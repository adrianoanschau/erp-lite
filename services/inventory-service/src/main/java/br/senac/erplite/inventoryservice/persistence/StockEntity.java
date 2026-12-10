package br.senac.erplite.inventoryservice.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "stocks")
public class StockEntity {
	@Id
	@Column(name = "product_id", nullable = false, length = 100)
	private String productId;

	@Column(nullable = false)
	private int quantity;

	protected StockEntity() {
	}

	public StockEntity(String productId, int quantity) {
		this.productId = productId;
		this.quantity = quantity;
	}

	public String getProductId() {
		return productId;
	}

	public int getQuantity() {
		return quantity;
	}

	public void adjustQuantity(int change) {
		quantity += change;
	}
}
