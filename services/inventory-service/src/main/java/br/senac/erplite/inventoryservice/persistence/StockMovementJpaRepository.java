package br.senac.erplite.inventoryservice.persistence;

import org.springframework.data.jpa.repository.JpaRepository;

public interface StockMovementJpaRepository extends JpaRepository<StockMovementEntity, String> {
}
