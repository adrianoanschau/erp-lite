package br.senac.erplite.identity;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class AuthLoginControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void rejectsMalformedEmailWithContractValidationError() throws Exception {
		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"invalid-email","password":"password"}
					"""))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("validation"))
			.andExpect(jsonPath("$.error.field").value("email"));
	}

	@Test
	void rejectsMissingPasswordWithContractValidationError() throws Exception {
		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"maria@comercio.local"}
					"""))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("validation"))
			.andExpect(jsonPath("$.error.field").value("password"));
	}

	@Test
	void rejectsMalformedJsonWithContractError() throws Exception {
		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("{"))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("invalid_json"))
			.andExpect(jsonPath("$.error.field").doesNotExist());
	}

	@Test
	void rejectsCredentialsUntilFirstAccessSetsPassword() throws Exception {
		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"maria@comercio.local","password":"any-non-empty-password"}
					"""))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("invalid_credentials"))
			.andExpect(jsonPath("$.error.field").doesNotExist());
	}

	@Test
	void returnsCurrentUserFixture() throws Exception {
		mockMvc.perform(get("/auth/me"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.id").value("usr_maria"))
			.andExpect(jsonPath("$.name").value("Maria Souza"))
			.andExpect(jsonPath("$.email").value("maria@comercio.local"));
	}

	@Test
	void logsOutWithNoContent() throws Exception {
		mockMvc.perform(post("/auth/logout"))
			.andExpect(status().isNoContent())
			.andExpect(content().string(""));
	}

	@Test
	void documentsAuthOperationsInOpenApi() throws Exception {
		mockMvc.perform(get("/v3/api-docs"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.paths['/auth/login'].post").exists())
			.andExpect(jsonPath("$.paths['/auth/me'].get").exists())
			.andExpect(jsonPath("$.paths['/auth/logout'].post").exists());
	}
}
