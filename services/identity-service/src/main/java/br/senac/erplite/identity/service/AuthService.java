package br.senac.erplite.identity.service;

import br.senac.erplite.identity.dto.CurrentUserResponse;
import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.exception.ApiException;
import br.senac.erplite.identity.model.User;
import br.senac.erplite.identity.repository.InMemoryUserRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	private static final String CURRENT_USER_FIXTURE_ID = "usr_maria";

	private final InMemoryUserRepository userRepository;

	public AuthService(InMemoryUserRepository userRepository) {
		this.userRepository = userRepository;
	}

	public LoginResponse login(LoginRequest request) {
		// A5 will provision a password before this service can authenticate an account.
		throw ApiException.invalidCredentials();
	}

	public CurrentUserResponse currentUser() {
		User user = userRepository.findById(CURRENT_USER_FIXTURE_ID)
			.orElseThrow(() -> new IllegalStateException("Current user fixture is missing."));
		return new CurrentUserResponse(user.id(), user.name(), user.email());
	}
}
