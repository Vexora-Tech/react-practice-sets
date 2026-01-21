import { useState } from "react";

function User () { 
const userData = [
    {id: 1, name: 'Vansh', skill: 'React'},
    {id: 2, name: 'John', skill: 'Angular'},
    {id: 3, name: 'Doe', skill: 'Vue'},
    {id: 4, name: 'Smith', skill: 'Svelte'}
];

    return (
        <>
        {/* <h1>USER</h1>
        <table border="1">
            <thead>
                <tr>
                    <td>ID</td>
                    <td>Name</td>
                    <td>Skill</td>
                </tr>
            </thead>
            <tbody border="1">
            {userData.map((user) => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.skill}</td>
                </tr>
            ))}
        </tbody>
        </table>*/}

        
        </>
    )
}

export default User;