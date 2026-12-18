package br.senac.erplite.identity.repository;

import br.senac.erplite.identity.model.User;
import br.senac.erplite.identity.model.Invitation;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Repository
public class InMemoryUserRepository implements UserRepository {

	private final Map<String, User> users = new ConcurrentHashMap<>();
	private final Map<String, Invitation> invitations = new ConcurrentHashMap<>();

	public InMemoryUserRepository(
		@Value("${identity.dev-fixture-enabled:false}") boolean devFixtureEnabled
	) {
		if (devFixtureEnabled) {
			users.put(
				"usr_maria",
				new User(
					"usr_maria",
					"Maria Souza",
					"maria@comercio.local",
					new BCryptPasswordEncoder().encode("password123")
				)
			);
		}
	}

	@Override
	public Optional<User> findById(String id) {
		return Optional.ofNullable(users.get(id));
	}

	@Override
	public Optional<User> findByEmail(String email) {
		return users.values().stream()
			.filter(user -> user.email().equalsIgnoreCase(email))
			.findFirst();
	}

	@Override
	public synchronized boolean createUserIfEmailAbsent(User user) {
		if (findByEmail(user.email()).isPresent()) {
			return false;
		}
		users.put(user.id(), user);
		return true;
	}

	@Override
	public synchronized boolean createFirstUserIfEmpty(User user) {
		if (!users.isEmpty()) {
			return false;
		}
		users.put(user.id(), user);
		return true;
	}

	@Override
	public boolean saveInvitation(String token, Invitation invitation) {
		return invitations.putIfAbsent(token, invitation) == null;
	}

	@Override
	public synchronized Optional<Invitation> findValidInvitation(String token, Instant now) {
		Invitation invitation = invitations.get(token);
		if (invitation == null) {
			return Optional.empty();
		}
		if (!invitation.expiresAt().isAfter(now)) {
			invitations.remove(token, invitation);
			return Optional.empty();
		}
		return Optional.of(invitation);
	}

	@Override
	public synchronized Optional<Invitation> consumeValidInvitation(String token, Instant now) {
		return findValidInvitation(token, now)
			.map(invitation -> {
				invitations.remove(token, invitation);
				return invitation;
			});
	}

	@Override
	public boolean updatePasswordHash(String userId, String passwordHash) {
		return users.computeIfPresent(
			userId,
			(id, user) -> new User(user.id(), user.name(), user.email(), passwordHash)
		) != null;
	}
}
