package br.senac.erplite.identity;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = {
	"identity.dev-fixture-enabled=false",
	"identity.initial-admin.name=Configured Admin",
	"identity.initial-admin.email=invalid-email",
	"identity.initial-admin.setup-key=test-only-initial-admin-setup-key"
})
@AutoConfigureMockMvc
class SetupZeroValidationControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void rejectsInvalidConfiguredEmailUsingStandardErrorEnvelope() throws Exception {
		mockMvc.perform(post("/auth/setup")
				.header("X-Setup-Key", "test-only-initial-admin-setup-key"))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.error.code").value("validation"))
			.andExpect(jsonPath("$.error.field").value("email"));
	}
}
