
package br.senac.erplite.financeservice.service;

import br.senac.erplite.financeservice.exception.PaymentFailedException;
import br.senac.erplite.financeservice.exception.ReceivableNotFoundException;
import br.senac.erplite.financeservice.model.Receivable;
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
                .orElseThrow(() -> new ReceivableNotFoundException(id));

        if (receivable.isSimulatePaymentFailure()) {
            throw new PaymentFailedException(id);
        }

        receivable.markAsPaid();

        return receivableRepository.save(receivable);
    }
}
