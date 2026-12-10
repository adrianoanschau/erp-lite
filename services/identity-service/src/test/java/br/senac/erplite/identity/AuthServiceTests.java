package br.senac.erplite.identity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.exception.ApiException;
import br.senac.erplite.identity.repository.InMemoryUserRepository;
import br.senac.erplite.identity.service.AuthService;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;

class AuthServiceTests {

	private final AuthService authService = new AuthService(new InMemoryUserRepository());

	@Test
	void rejectsLoginUntilFirstAccessSetsPassword() {
		ApiException exception = assertThrows(
			ApiException.class,
			() -> authService.login(new LoginRequest("maria@comercio.local", "password"))
		);

		assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatus());
		assertEquals("invalid_credentials", exception.getCode());
	}
}
