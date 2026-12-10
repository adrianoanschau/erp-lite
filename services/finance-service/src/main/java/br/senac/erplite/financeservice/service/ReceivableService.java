
package br.senac.erplite.financeservice.service;

import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.model.ReceivableStatus;
import br.senac.erplite.financeservice.repository.ReceivableRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReceivableService {

    private final ReceivableRepository receivableRepository;

    public ReceivableService(ReceivableRepository receivableRepository) {
        this.receivableRepository = receivableRepository;
    }

    public List<Receivable> findAll() {
        return receivableRepository.findAll();
    }

    public Receivable pay(String id) {
        Receivable receivable = receivableRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Receivable not found"
                ));

        receivable.markAsPaid();

        return receivableRepository.save(receivable);
    }
}
