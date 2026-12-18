package br.senac.erplite.inventoryservice.controller;

import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.ApplicationContext;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("memory")
class MemoryProfileTests {
	@Autowired
	private ApplicationContext applicationContext;

	@Autowired
	private MockMvc mockMvc;

	@Test
	void startsWithoutDataSourceAndAcceptsMovementsForUnknownProducts() throws Exception {
		assertFalse(applicationContext.containsBean("dataSource"));

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items", hasSize(3)));

		mockMvc.perform(post("/stock-movements")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "type": "in",
								  "productId": "prd_novo",
								  "quantity": 8,
								  "origin": "purchase"
								}
								"""))
				.andExpect(status().isCreated());

		mockMvc.perform(get("/stocks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[?(@.productId == 'prd_novo')].quantity")
						.value(contains(8)));
	}
}
