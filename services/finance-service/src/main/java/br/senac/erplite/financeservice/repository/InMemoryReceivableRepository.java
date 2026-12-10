
package br.senac.erplite.financeservice.repository;

import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.model.ReceivableStatus;

import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class InMemoryReceivableRepository implements ReceivableRepository {

    private final ConcurrentHashMap<String, Receivable> receivables =
            new ConcurrentHashMap<>();

   
public InMemoryReceivableRepository() {
    Receivable receivable = new Receivable(
            "rcv_1041",
            "1041",
            new BigDecimal("36.00"),
            LocalDate.of(2027, 1, 20),
            ReceivableStatus.OPEN
    );

    receivables.put(receivable.getId(), receivable);

    Receivable failedReceivable = new Receivable(
            "rcv_falha",
            "1042",
            new BigDecimal("50.00"),
            LocalDate.of(2027, 1, 21),
            ReceivableStatus.OPEN
    );

    receivables.put(failedReceivable.getId(), failedReceivable);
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
