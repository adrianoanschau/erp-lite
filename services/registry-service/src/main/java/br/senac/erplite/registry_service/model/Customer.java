
package br.senac.erplite.registry_service.model;

public record Customer( /*Record mais facil, não precisamso usar o get e set */
    String id,
    String name,
    String email,
    String document,
    String phone,
    String status
) {
}
