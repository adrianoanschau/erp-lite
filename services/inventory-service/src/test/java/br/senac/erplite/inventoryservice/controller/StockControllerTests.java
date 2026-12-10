package br.senac.erplite.inventoryservice.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StockControllerTests {
	@Autowired
	private MockMvc mockMvc;

	@Test
	void listsFixtureStocksInTheContractShape() throws Exception {
		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[0].productId").value("prd_pao"))
				.andExpect(jsonPath("$.items[0].quantity").value(120))
				.andExpect(jsonPath("$.items[1].productId").value("prd_cafe"))
				.andExpect(jsonPath("$.items[2].productId").value("prd_leite"));
	}

	@Test
	void createsMovementAndUpdatesTheStock() throws Exception {
		mockMvc.perform(post("/stock-movements")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "type": "in",
								  "productId": "prd_http_test",
								  "quantity": 7,
								  "origin": "purchase"
								}
								"""))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.id").value("mov_1"))
				.andExpect(jsonPath("$.type").value("in"))
				.andExpect(jsonPath("$.productId").value("prd_http_test"))
				.andExpect(jsonPath("$.quantity").value(7))
				.andExpect(jsonPath("$.origin").value("purchase"));

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[3].productId").value("prd_http_test"))
				.andExpect(jsonPath("$.items[3].quantity").value(7));
	}

	@Test
	void rejectsInvalidQuantityWithTheContractErrorShape() throws Exception {
		mockMvc.perform(post("/stock-movements")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "type": "in",
								  "productId": "prd_leite",
								  "quantity": 0,
								  "origin": "purchase"
								}
								"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.error.code").value("validation"))
				.andExpect(jsonPath("$.error.field").value("quantity"));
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
