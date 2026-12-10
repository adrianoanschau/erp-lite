package br.senac.erplite.inventoryservice.persistence;

import java.util.Optional;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StockJpaRepository extends JpaRepository<StockEntity, String> {
	@Lock(LockModeType.PESSIMISTIC_WRITE)
	@Query("select stock from StockEntity stock where stock.productId = :productId")
	Optional<StockEntity> findByProductIdForUpdate(@Param("productId") String productId);
}
