package br.senac.erplite.salesservice.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class OrderControllerTests {
	@Autowired
	private MockMvc mockMvc;

	@Test
	void listsOrdersInTheContractShape() throws Exception {
		mockMvc.perform(get("/orders"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items", hasSize(2)))
				.andExpect(jsonPath("$.items[0].id").value("1042"))
				.andExpect(jsonPath("$.items[0].items[0].unitPrice").value(1.5));
	}

	@Test
	void returnsOrderById() throws Exception {
		mockMvc.perform(get("/orders/1041"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").value("1041"))
				.andExpect(jsonPath("$.status").value("confirmed"))
				.andExpect(jsonPath("$.total").value(36));
	}

	@Test
	void returnsNotFoundWhenOrderDoesNotExist() throws Exception {
		mockMvc.perform(get("/orders/9999"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.error.code").value("not_found"));
	}
}
