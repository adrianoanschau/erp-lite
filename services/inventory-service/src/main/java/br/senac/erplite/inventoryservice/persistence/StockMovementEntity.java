package br.senac.erplite.inventoryservice.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import br.senac.erplite.inventoryservice.model.StockMovement;

@Entity
@Table(name = "stock_movements")
public class StockMovementEntity {
	@Id
	@Column(name = "id", nullable = false, length = 40)
	private String id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "product_id", referencedColumnName = "product_id", nullable = false)
	private StockEntity stock;

	@Column(nullable = false, length = 16)
	private String type;

	@Column(nullable = false)
	private int quantity;

	@Column(nullable = false, length = 16)
	private String origin;

	protected StockMovementEntity() {
	}

	public StockMovementEntity(StockMovement movement, StockEntity stock) {
		this.id = movement.id();
		this.stock = stock;
		this.type = movement.type();
		this.quantity = movement.quantity();
		this.origin = movement.origin();
	}

	public String getId() {
		return id;
	}

	public StockMovement toModel() {
		return new StockMovement(id, type, stock.getProductId(), quantity, origin);
	}
}
