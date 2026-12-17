package br.senac.erplite.inventoryservice.repository;

import java.util.List;

import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.model.StockMovement;

public interface StockRepository {
	List<Stock> findAll();

	int quantityFor(String productId);

	boolean containsProduct(String productId);

	Stock adjustQuantity(String productId, int change);

	void saveMovement(StockMovement movement);
}
