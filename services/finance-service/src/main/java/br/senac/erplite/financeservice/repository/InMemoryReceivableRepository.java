
package br.senac.erplite.financeservice.repository;

import br.senac.erplite.financeservice.model.Receivable;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class InMemoryReceivableRepository implements ReceivableRepository {

    private final ConcurrentHashMap<String, Receivable> receivables =
            new ConcurrentHashMap<>();

    public InMemoryReceivableRepository(JsonMapper objectMapper) {
        try (InputStream input = new ClassPathResource("receivables.json")
                .getInputStream()) {

            List<Receivable> fixture = objectMapper.readValue(
                    input,
                    new TypeReference<List<Receivable>>() {}
            );

            fixture.forEach(receivable ->
                    receivables.put(receivable.getId(), receivable)
            );

        } catch (IOException exception) {
            throw new IllegalStateException(
                    "Failed to load receivables fixture.",
                    exception
            );
        }
    }

    @Override
    public List<Receivable> findAll() {
        return List.copyOf(receivables.values());
    }

    @Override
    public Optional<Receivable> findById(String id) {
        return Optional.ofNullable(receivables.get(id));
    }

    @Override
    public Receivable save(Receivable receivable) {
        receivables.put(receivable.getId(), receivable);
        return receivable;
    }
}
