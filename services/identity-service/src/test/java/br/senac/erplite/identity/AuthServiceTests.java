package br.senac.erplite.identity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.exception.ApiException;
import br.senac.erplite.identity.repository.InMemoryUserRepository;
import br.senac.erplite.identity.service.AuthService;
import br.senac.erplite.identity.service.JwtTokenService;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

class AuthServiceTests {

	private final AuthService authService = new AuthService(
		new InMemoryUserRepository(),
		new BCryptPasswordEncoder(),
		new JwtTokenService(
			"test-only-jwt-secret-with-at-least-32-bytes",
			3600
		)
	);

	@Test
	void rejectsLoginUntilFirstAccessSetsPassword() {
		ApiException exception = assertThrows(
			ApiException.class,
			() -> authService.login(new LoginRequest("maria@comercio.local", "password"))
		);

		assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatus());
		assertEquals("invalid_credentials", exception.getCode());
	}

	@Test
	void authenticatesFixtureWithConfiguredPassword() {
		LoginResponse response = authService.login(
			new LoginRequest("maria@comercio.local", "password123")
		);

		assertEquals("Bearer", response.tokenType());
		assertEquals(false, response.accessToken().isBlank());
	}
}
