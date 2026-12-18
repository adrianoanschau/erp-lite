package br.senac.erplite.identity.repository;

import br.senac.erplite.identity.model.User;
import br.senac.erplite.identity.model.Invitation;
import java.time.Instant;
import java.util.Optional;

public interface UserRepository {

	Optional<User> findById(String id);

	Optional<User> findByEmail(String email);

	boolean createUserIfEmailAbsent(User user);

	boolean createFirstUserIfEmpty(User user);

	boolean saveInvitation(String token, Invitation invitation);

	Optional<Invitation> findValidInvitation(String token, Instant now);

	Optional<Invitation> consumeValidInvitation(String token, Instant now);

	boolean updatePasswordHash(String userId, String passwordHash);
}
