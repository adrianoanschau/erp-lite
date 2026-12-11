package br.senac.erplite.identity.service;

import br.senac.erplite.identity.dto.CurrentUserResponse;
import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.exception.ApiException;
import br.senac.erplite.identity.model.User;
import br.senac.erplite.identity.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtTokenService jwtTokenService;

	public AuthService(
		UserRepository userRepository,
		PasswordEncoder passwordEncoder,
		JwtTokenService jwtTokenService
	) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtTokenService = jwtTokenService;
	}

	public LoginResponse login(LoginRequest request) {
		User user = userRepository.findByEmail(request.email())
			.filter(candidate -> passwordEncoder.matches(
				request.password(),
				candidate.passwordHash()
			))
			.orElseThrow(ApiException::invalidCredentials);

		return new LoginResponse(
			jwtTokenService.createToken(user.id()),
			"Bearer"
		);
	}

	public CurrentUserResponse currentUser(String accessToken) {
		String userId = validateAccessToken(accessToken);
		User user = userRepository.findById(userId)
			.orElseThrow(ApiException::unauthorized);
		return new CurrentUserResponse(user.id(), user.name(), user.email());
	}

	public void logout(String accessToken) {
		validateAccessToken(accessToken);
	}

	private String validateAccessToken(String accessToken) {
		try {
			return jwtTokenService.validateToken(accessToken);
		} catch (IllegalArgumentException | IllegalStateException exception) {
			throw ApiException.unauthorized();
		}
	}
}
