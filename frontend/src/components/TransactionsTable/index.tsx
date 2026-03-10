import React from "react";
import { useUsers } from "../../hooks/useUsers";
import { Container } from "./styles";

import editImage from "../../assets/edit.png"
import deleteImage from "../../assets/delete.png"

export function TransactionsTable(){

    const {users,deleteUser} = useUsers()

    return (
        <Container>
            <table data-testid="users-table">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Telefone</th>
                        <th>Nascimento</th>
                        <th>Cidade</th>
                        <th>Empresas</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {users.map(user => (

                        <tr key={user.id_user}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.telephone}</td>
                            <td>
                                {new Intl.DateTimeFormat('pt-BR')
                                .format(new Date(user.birth_date))}
                            </td>
                            <td>{user.birth_city}</td>
                            <td>{user.companies}</td>
                            <td>
                                <button data-testid="button-edit-user">
                                    <img src={editImage} alt="edit" />
                                </button>

                                <button
                                    data-testid="button-delete-user"
                                    onClick={() => deleteUser(user.id_user)}
                                >
                                    <img 
                                        src={deleteImage} 
                                        alt="delete"
                                    />
                                </button>
                            </td>
                        </tr>

                        )
                    )}
                </tbody>
            </table>
        </Container>
    )
}