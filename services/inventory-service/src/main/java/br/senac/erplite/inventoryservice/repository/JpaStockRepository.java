package br.senac.erplite.inventoryservice.repository;

import java.util.List;

import org.springframework.context.annotation.Profile;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.model.StockMovement;
import br.senac.erplite.inventoryservice.persistence.StockEntity;
import br.senac.erplite.inventoryservice.persistence.StockJpaRepository;
import br.senac.erplite.inventoryservice.persistence.StockMovementEntity;
import br.senac.erplite.inventoryservice.persistence.StockMovementJpaRepository;

@Repository
@Profile("!memory")
public class JpaStockRepository implements StockRepository {
	private final StockJpaRepository stocks;
	private final StockMovementJpaRepository movements;

	public JpaStockRepository(StockJpaRepository stocks, StockMovementJpaRepository movements) {
		this.stocks = stocks;
		this.movements = movements;
	}

	@Override
	@Transactional(readOnly = true)
	public List<Stock> findAll() {
		return stocks.findAll(Sort.by(Sort.Direction.ASC, "productId")).stream()
				.map(stock -> new Stock(stock.getProductId(), stock.getQuantity()))
				.toList();
	}

	@Override
	@Transactional
	public int quantityFor(String productId) {
		return stocks.findByProductIdForUpdate(productId)
				.map(StockEntity::getQuantity)
				.orElse(0);
	}

	@Override
	@Transactional(readOnly = true)
	public boolean containsProduct(String productId) {
		return stocks.existsById(productId);
	}

	@Override
	@Transactional
	public Stock adjustQuantity(String productId, int change) {
		StockEntity stock = stocks.findByProductIdForUpdate(productId)
				.orElseGet(() -> new StockEntity(productId, 0));
		stock.adjustQuantity(change);
		StockEntity savedStock = stocks.save(stock);
		return new Stock(savedStock.getProductId(), savedStock.getQuantity());
	}

	@Override
	@Transactional
	public void saveMovement(StockMovement movement) {
		StockEntity stock = stocks.getReferenceById(movement.productId());
		movements.save(new StockMovementEntity(movement, stock));
	}
}
