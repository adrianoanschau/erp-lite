package br.senac.erplite.inventoryservice.controller;

import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.startsWith;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.DefaultApplicationArguments;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import br.senac.erplite.inventoryservice.service.StockFixtureInitializer;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StockControllerTests {
	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@Autowired
	private StockFixtureInitializer stockFixtureInitializer;

	@Test
	void listsFixtureStocksInTheContractShape() throws Exception {
		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items", hasSize(3)))
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_pao')].quantity", contains(120)))
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_cafe')].quantity", contains(40)))
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_leite')].quantity", contains(15)));
	}

	@Test
	void createsMovementAndUpdatesTheStock() throws Exception {
		mockMvc.perform(post("/stock-movements")
					.contentType(MediaType.APPLICATION_JSON)
					.content("""
						{
						  "type": "in",
						  "productId": "prd_leite",
						  "quantity": 20,
						  "origin": "purchase"
						}
						"""))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.id", startsWith("mov_")))
				.andExpect(jsonPath("$.type").value("in"))
				.andExpect(jsonPath("$.productId").value("prd_leite"))
				.andExpect(jsonPath("$.quantity").value(20))
				.andExpect(jsonPath("$.origin").value("purchase"));

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_leite')].quantity", contains(35)));
		assertEquals(1L, jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM inventory.stock_movements",
				Long.class));
	}

	@Test
	void fixtureInitializationDoesNotRestoreExistingStock() throws Exception {
		mockMvc.perform(post("/stock-movements")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "type": "out",
								  "productId": "prd_pao",
								  "quantity": 120,
								  "origin": "manual"
								}
								"""))
				.andExpect(status().isCreated());

		stockFixtureInitializer.run(new DefaultApplicationArguments(new String[0]));

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_pao')].quantity", contains(0)));
	}

	@Test
	void rejectsInvalidQuantitiesWithoutChangingTheStock() throws Exception {
		assertInvalidQuantityDoesNotChangeStock("""
				{
				  "type": "in",
				  "productId": "prd_leite",
				  "origin": "purchase"
				}
				""", "Informe a quantidade.");

		assertInvalidQuantityDoesNotChangeStock("""
				{
				  "type": "in",
				  "productId": "prd_leite",
				  "quantity": 0,
				  "origin": "purchase"
				}
				""", "Informe uma quantidade positiva.");

		assertInvalidQuantityDoesNotChangeStock("""
				{
				  "type": "in",
				  "productId": "prd_leite",
				  "quantity": -5,
				  "origin": "purchase"
				}
				""", "Informe uma quantidade positiva.");
	}

	private void assertInvalidQuantityDoesNotChangeStock(String requestBody, String expectedMessage)
			throws Exception {
		mockMvc.perform(post("/stock-movements")
					.contentType(MediaType.APPLICATION_JSON)
					.content(requestBody))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.error.code").value("validation"))
				.andExpect(jsonPath("$.error.message").value(expectedMessage))
				.andExpect(jsonPath("$.error.field").value("quantity"));

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_leite')].quantity", contains(15)));
		assertEquals(0L, jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM inventory.stock_movements",
				Long.class));
	}

	@Test
	void rejectsMovementWithInsufficientStockWithoutAFieldError() throws Exception {
		mockMvc.perform(post("/stock-movements")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "type": "out",
								  "productId": "prd_leite",
								  "quantity": 16,
								  "origin": "sale"
								}
								"""))
				.andExpect(status().isConflict())
				.andExpect(jsonPath("$.error.code").value("insufficient_stock"))
				.andExpect(jsonPath("$.error.field").doesNotExist());

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_leite')].quantity", contains(15)));
		assertEquals(0L, jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM inventory.stock_movements",
				Long.class));
	}

	@Test
	void returnsContractErrorForUnknownRoute() throws Exception {
		mockMvc.perform(get("/unknown-route"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.error.code").value("not_found"));
	}

	@Test
	void publishesOperationSummariesInOpenApi() throws Exception {
		mockMvc.perform(get("/v3/api-docs"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.paths['/stocks'].get.summary")
						.value("Lista os saldos de estoque por produto"))
				.andExpect(jsonPath("$.paths['/stock-movements'].post.summary")
						.value("Registra uma entrada ou saída de estoque"));
	}
}
