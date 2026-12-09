package br.senac.erplite.identity.service;

import br.senac.erplite.identity.dto.CurrentUserResponse;
import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.exception.ApiException;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	public LoginResponse login(LoginRequest request) {
		// A5 will provision a password before this service can authenticate an account.
		throw ApiException.invalidCredentials();
	}

	public CurrentUserResponse currentUser() {
		return new CurrentUserResponse(
			"usr_maria",
			"Maria Souza",
			"maria@comercio.local"
		);
	}
}
