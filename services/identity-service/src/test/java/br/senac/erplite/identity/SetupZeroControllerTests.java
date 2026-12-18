package br.senac.erplite.identity;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest(properties = {
	"identity.dev-fixture-enabled=false",
	"identity.initial-admin.name=Maria Setup",
	"identity.initial-admin.email=admin@comercio.local",
	"identity.initial-admin.setup-key=test-only-initial-admin-setup-key"
})
@AutoConfigureMockMvc
class SetupZeroControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void createsInitialAdminOnceAndAllowsFirstAccess() throws Exception {
		mockMvc.perform(post("/auth/setup"))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("unauthorized"));

		mockMvc.perform(post("/auth/setup")
				.header("X-Setup-Key", "wrong-setup-key"))
			.andExpect(status().isUnauthorized())
			.andExpect(jsonPath("$.error.code").value("unauthorized"));

		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"maria@comercio.local","password":"password123"}
					"""))
			.andExpect(status().isUnauthorized());

		MvcResult setupResult = mockMvc.perform(post("/auth/setup")
				.header("X-Setup-Key", "test-only-initial-admin-setup-key"))
			.andExpect(status().isCreated())
			.andExpect(jsonPath("$.name").value("Maria Setup"))
			.andExpect(jsonPath("$.email").value("admin@comercio.local"))
			.andExpect(jsonPath("$.link").isNotEmpty())
			.andReturn();

		String link = setupResult.getResponse().getContentAsString();
		Matcher tokenMatcher = Pattern.compile("/acesso/([A-Za-z0-9_-]+)").matcher(link);
		if (!tokenMatcher.find()) {
			throw new AssertionError("The setup response did not contain a first-access link.");
		}
		String token = tokenMatcher.group(1);

		mockMvc.perform(post("/auth/setup")
				.header("X-Setup-Key", "test-only-initial-admin-setup-key"))
			.andExpect(status().isConflict())
			.andExpect(jsonPath("$.error.code").value("setup_already_completed"))
			.andExpect(jsonPath("$.error.field").doesNotExist());

		mockMvc.perform(get("/auth/invitations/{token}", token))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.valid").value(true))
			.andExpect(jsonPath("$.name").value("Maria Setup"))
			.andExpect(jsonPath("$.email").value("admin@comercio.local"));

		mockMvc.perform(post("/auth/invitations/{token}", token)
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"password":"initial-admin-password"}
					"""))
			.andExpect(status().isNoContent());

		mockMvc.perform(post("/auth/login")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{"email":"admin@comercio.local","password":"initial-admin-password"}
					"""))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.accessToken").isNotEmpty());
	}

	@Test
	void documentsSetupZeroAsPublicOperationInOpenApi() throws Exception {
		mockMvc.perform(get("/v3/api-docs"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.paths['/auth/setup'].post").exists())
			.andExpect(jsonPath("$.paths['/auth/setup'].post.security[0].setupKeyAuth").isArray())
			.andExpect(jsonPath("$.components.securitySchemes.setupKeyAuth.type").value("apiKey"))
			.andExpect(jsonPath("$.components.securitySchemes.setupKeyAuth.name").value("X-Setup-Key"));
	}
}
