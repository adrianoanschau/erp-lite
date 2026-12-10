package br.senac.erplite.financeservice.repository;

import br.senac.erplite.financeservice.model.Receivable;

import java.util.List;
import java.util.Optional;

public interface ReceivableRepository {

    List<Receivable> findAll();

    Optional<Receivable> findById(String id);

    Receivable save(Receivable receivable);
}
