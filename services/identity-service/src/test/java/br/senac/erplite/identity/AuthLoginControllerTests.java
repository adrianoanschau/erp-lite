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
import org.springframework.test.web.servlet.MvcResult;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@SpringBootTest(properties = "identity.dev-fixture-enabled=true")
@AutoConfigureMockMvc
class AuthLoginControllerTests {

	@Autowired
	private MockMvc mockMvc;

	private String loginAndGetToken() throws Exception {
		MvcResult result = mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"maria@comercio.local","password":"password123"}
					"""))
			.andExpect(status().isOk())
			.andReturn();

		String response = result.getResponse().getContentAsString();
		Matcher matcher = Pattern.compile("\"accessToken\":\"([^\"]+)\"").matcher(response);
		if (!matcher.find()) {
			throw new AssertionError("The login response did not contain accessToken.");
		}
		return matcher.group(1);
	}

	private String inviteAndGetToken(String email) throws Exception {
		String accessToken = loginAndGetToken();
		MvcResult result = mockMvc.perform(post("/auth/invitations")
				.header("Authorization", "Bearer " + accessToken)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"name":"João Lima","email":"%s"}
					""".formatted(email)))
			.andExpect(status().isCreated())
			.andExpect(jsonPath("$.name").value("João Lima"))
			.andExpect(jsonPath("$.email").value(email))
			.andReturn();

		Matcher matcher = Pattern.compile("/acesso/([^\"]+)").matcher(
			result.getResponse().getContentAsString()
		);
		if (!matcher.find()) {
			throw new AssertionError("The invitation response did not contain a link token.");
		}
		return matcher.group(1);
	}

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
	void rejectsWrongPassword() throws Exception {
		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"maria@comercio.local","password":"wrong-password"}
					"""))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("invalid_credentials"))
			.andExpect(jsonPath("$.error.field").doesNotExist());
	}

	@Test
	void authenticatesLocalFixtureAndReturnsBearerToken() throws Exception {
		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"maria@comercio.local","password":"password123"}
					"""))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.accessToken").isNotEmpty())
			.andExpect(jsonPath("$.tokenType").value("Bearer"));
	}

	@Test
	void returnsCurrentUserFixture() throws Exception {
		String token = loginAndGetToken();

		mockMvc.perform(get("/auth/me")
				.header("Authorization", "Bearer " + token))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.id").value("usr_maria"))
			.andExpect(jsonPath("$.name").value("Maria Souza"))
			.andExpect(jsonPath("$.email").value("maria@comercio.local"));
	}

	@Test
	void logsOutWithNoContent() throws Exception {
		String token = loginAndGetToken();

		mockMvc.perform(post("/auth/logout")
				.header("Authorization", "Bearer " + token))
			.andExpect(status().isNoContent())
			.andExpect(content().string(""));
	}

	@Test
	void rejectsCurrentUserWithoutBearerToken() throws Exception {
		mockMvc.perform(get("/auth/me"))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("unauthorized"))
			.andExpect(jsonPath("$.error.field").doesNotExist());
	}

	@Test
	void rejectsLogoutWithInvalidBearerToken() throws Exception {
		mockMvc.perform(post("/auth/logout")
				.header("Authorization", "Bearer invalid-token"))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("unauthorized"))
			.andExpect(jsonPath("$.error.field").doesNotExist());
	}

	@Test
	void documentsAuthOperationsInOpenApi() throws Exception {
		mockMvc.perform(get("/v3/api-docs"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.paths['/auth/login'].post").exists())
			.andExpect(jsonPath("$.paths['/auth/me'].get").exists())
			.andExpect(jsonPath("$.paths['/auth/logout'].post").exists())
			.andExpect(jsonPath("$.paths['/auth/invitations'].post").exists())
			.andExpect(jsonPath("$.paths['/auth/invitations/{token}'].get").exists())
			.andExpect(jsonPath("$.paths['/auth/invitations/{token}'].post").exists())
			.andExpect(jsonPath("$.components.securitySchemes.bearerAuth.type").value("http"))
			.andExpect(jsonPath("$.components.securitySchemes.bearerAuth.scheme").value("bearer"))
			.andExpect(jsonPath("$.paths['/auth/me'].get.security").isArray())
			.andExpect(jsonPath("$.paths['/auth/logout'].post.security").isArray())
			.andExpect(jsonPath("$.paths['/auth/invitations'].post.security").isArray())
			.andExpect(jsonPath("$.paths['/auth/invitations/{token}'].get.security").doesNotExist())
			.andExpect(jsonPath("$.paths['/auth/invitations/{token}'].post.security").doesNotExist());
	}

	@Test
	void rejectsInvitationWithoutBearerToken() throws Exception {
		mockMvc.perform(post("/auth/invitations")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"name":"João Lima","email":"joao@example.com"}
					"""))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("unauthorized"));
	}

	@Test
	void rejectsInvalidInvitationEmailWithContractValidationError() throws Exception {
		String accessToken = loginAndGetToken();

		mockMvc.perform(post("/auth/invitations")
				.header("Authorization", "Bearer " + accessToken)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"name":"João Lima","email":"invalid-email"}
					"""))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("validation"))
			.andExpect(jsonPath("$.error.field").value("email"));
	}

	@Test
	void rejectsDuplicateInvitationEmailWithContractValidationError() throws Exception {
		String accessToken = loginAndGetToken();

		mockMvc.perform(post("/auth/invitations")
				.header("Authorization", "Bearer " + accessToken)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"name":"Maria Souza","email":"maria@comercio.local"}
					"""))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("validation"))
			.andExpect(jsonPath("$.error.field").value("email"));
	}

	@Test
	void createsInvitationAndAllowsOneTimeFirstAccessThenLogin() throws Exception {
		String email = "joao-" + System.nanoTime() + "@example.com";
		String invitationToken = inviteAndGetToken(email);

		mockMvc.perform(get("/auth/invitations/{token}", invitationToken))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.valid").value(true))
			.andExpect(jsonPath("$.name").value("João Lima"))
			.andExpect(jsonPath("$.email").value(email));

		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"%s","password":"nova-senha"}
					""".formatted(email)))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("invalid_credentials"));

		mockMvc.perform(post("/auth/invitations/{token}", invitationToken)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"password":"nova-senha"}
					"""))
			.andExpect(status().isNoContent())
			.andExpect(content().string(""));

		mockMvc.perform(get("/auth/invitations/{token}", invitationToken))
			.andExpect(status().isNotFound())
			.andExpect(jsonPath("$.error.code").value("invalid_token"));

		mockMvc.perform(post("/auth/invitations/{token}", invitationToken)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"password":"outra-senha"}
					"""))
			.andExpect(status().isNotFound())
			.andExpect(jsonPath("$.error.code").value("invalid_token"));

		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"%s","password":"nova-senha"}
					""".formatted(email)))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.accessToken").isNotEmpty())
			.andExpect(jsonPath("$.tokenType").value("Bearer"));
	}

	@Test
	void rejectsUnknownFirstAccessToken() throws Exception {
		mockMvc.perform(get("/auth/invitations/{token}", "unknown-token"))
			.andExpect(status().isNotFound())
			.andExpect(jsonPath("$.error.code").value("invalid_token"));

		mockMvc.perform(post("/auth/invitations/{token}", "unknown-token")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"password":"nova-senha"}
					"""))
			.andExpect(status().isNotFound())
			.andExpect(jsonPath("$.error.code").value("invalid_token"));
	}

	@Test
	void rejectsEmptyPasswordInFirstAccessWithContractValidationError() throws Exception {
		String email = "empty-password-" + System.nanoTime() + "@example.com";
		String invitationToken = inviteAndGetToken(email);

		mockMvc.perform(post("/auth/invitations/{token}", invitationToken)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"password":" "}
					"""))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("validation"))
			.andExpect(jsonPath("$.error.field").value("password"));

		mockMvc.perform(get("/auth/invitations/{token}", invitationToken))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.valid").value(true));
	}
}
