package br.senac.erplite.identity.service;

import br.senac.erplite.identity.dto.CurrentUserResponse;
import br.senac.erplite.identity.dto.InvitationRequest;
import br.senac.erplite.identity.dto.InvitationResponse;
import br.senac.erplite.identity.dto.InvitationStatusResponse;
import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.dto.SetPasswordRequest;
import br.senac.erplite.identity.exception.ApiException;
import br.senac.erplite.identity.model.InitialAdminConfiguration;
import br.senac.erplite.identity.model.Invitation;
import br.senac.erplite.identity.model.User;
import br.senac.erplite.identity.repository.UserRepository;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validator;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	private static final Duration INVITATION_TTL = Duration.ofHours(24);
	private static final String FIRST_ACCESS_URL = "http://localhost:5173/acesso/";
	private static final int TOKEN_BYTES = 32;

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtTokenService jwtTokenService;
	private final Validator validator;
	private final SecureRandom secureRandom = new SecureRandom();

	public AuthService(
		UserRepository userRepository,
		PasswordEncoder passwordEncoder,
		JwtTokenService jwtTokenService,
		Validator validator
	) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtTokenService = jwtTokenService;
		this.validator = validator;
	}

	public LoginResponse login(LoginRequest request) {
		User user = userRepository.findByEmail(request.email())
			.filter(candidate -> candidate.passwordHash() != null
				&& !candidate.passwordHash().isBlank()
				&& passwordEncoder.matches(request.password(), candidate.passwordHash()))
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

	public InvitationResponse setupZero(
		InitialAdminConfiguration configuration,
		String providedSetupKey,
		String configuredSetupKey
	) {
		validateSetupKey(providedSetupKey, configuredSetupKey);
		validateInitialAdminConfiguration(configuration);

		String name = configuration.name().trim();
		String email = configuration.email().trim().toLowerCase(Locale.ROOT);
		User admin = new User("usr_" + UUID.randomUUID(), name, email, null);
		if (!userRepository.createFirstUserIfEmpty(admin)) {
			throw ApiException.setupAlreadyCompleted();
		}

		String token = createInvitationToken();
		while (!userRepository.saveInvitation(
			token,
			new Invitation(admin.id(), Instant.now().plus(INVITATION_TTL))
		)) {
			token = createInvitationToken();
		}

		return new InvitationResponse(name, email, FIRST_ACCESS_URL + token);
	}

	public InvitationResponse inviteUser(InvitationRequest request, String accessToken) {
		String inviterId = validateAccessToken(accessToken);
		userRepository.findById(inviterId).orElseThrow(ApiException::unauthorized);

		String name = request.name().trim();
		String email = request.email().trim().toLowerCase(Locale.ROOT);
		User user = new User("usr_" + UUID.randomUUID(), name, email, null);
		if (!userRepository.createUserIfEmailAbsent(user)) {
			throw ApiException.validation("email", "Este e-mail já está cadastrado.");
		}

		String token = createInvitationToken();
		while (!userRepository.saveInvitation(
			token,
			new Invitation(user.id(), Instant.now().plus(INVITATION_TTL))
		)) {
			token = createInvitationToken();
		}

		return new InvitationResponse(name, email, FIRST_ACCESS_URL + token);
	}

	public InvitationStatusResponse invitationStatus(String token) {
		Invitation invitation = userRepository.findValidInvitation(token, Instant.now())
			.orElseThrow(ApiException::invalidToken);
		User user = userRepository.findById(invitation.userId())
			.orElseThrow(ApiException::invalidToken);
		return new InvitationStatusResponse(true, user.name(), user.email());
	}

	public void setPassword(String token, SetPasswordRequest request) {
		Invitation invitation = userRepository.consumeValidInvitation(token, Instant.now())
			.orElseThrow(ApiException::invalidToken);
		String passwordHash = passwordEncoder.encode(request.password());
		if (!userRepository.updatePasswordHash(invitation.userId(), passwordHash)) {
			throw ApiException.invalidToken();
		}
	}

	private String createInvitationToken() {
		byte[] tokenBytes = new byte[TOKEN_BYTES];
		secureRandom.nextBytes(tokenBytes);
		return Base64.getUrlEncoder().withoutPadding().encodeToString(tokenBytes);
	}

	private void validateInitialAdminConfiguration(InitialAdminConfiguration configuration) {
		var violations = validator.validate(configuration);
		for (String field : List.of("name", "email")) {
			ConstraintViolation<InitialAdminConfiguration> violation = violations.stream()
				.filter(candidate -> candidate.getPropertyPath().toString().equals(field))
				.findFirst()
				.orElse(null);
			if (violation != null) {
				throw ApiException.validation(field, violation.getMessage());
			}
		}
	}

	private void validateSetupKey(String providedSetupKey, String configuredSetupKey) {
		if (configuredSetupKey == null
			|| configuredSetupKey.getBytes(StandardCharsets.UTF_8).length < 32) {
			throw ApiException.setupConfigurationError();
		}
		if (providedSetupKey == null || !MessageDigest.isEqual(
			providedSetupKey.getBytes(StandardCharsets.UTF_8),
			configuredSetupKey.getBytes(StandardCharsets.UTF_8)
		)) {
			throw ApiException.invalidSetupKey();
		}
	}

	private String validateAccessToken(String accessToken) {
		try {
			return jwtTokenService.validateToken(accessToken);
		} catch (IllegalArgumentException | IllegalStateException exception) {
			throw ApiException.unauthorized();
		}
	}
}
