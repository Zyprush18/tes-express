'use strict';

class UserService {
    constructor() {
        this.user = [
            {
                id: 1,
                name: 'ikmal',
                class: '2B',
                address: 'jl. ini aja'
            },
            {
                id: 2,
                name: 'Amal',
                class: '2B',
                address: 'jl. ini aja'
            }
        ];
    }

    findById = (idUser) => {
        return this.user.find(u => u.id === idUser);
    }


    GetAllData = () => {
        return this.user;
    }

    AddData= (req) => {
        let data = {
            id: this.user.length + 1,
            name: req.name,
            class: req.class,
            address: req.address
        }

        this.user.push(data);
    }

    GetDataById = (id) => {
        return this.findById(id);
    }

    Update = (req,id) => {
        const data = this.findById(id);

        if (!data) {
            return 'not found'
        }

        data.name = req.name ?? data.name
        data.class = req.class ?? data.class
        data.address = req.address ?? data.address

        return 'ok'
    }

    Delete = (id) => {
        const data = this.findById(id);

        if (!data) {
            return 'not found'
        }

        this.user = this.user.filter(u => u.id !=  data.id);
        return 'ok'
    }
}


module.exports = UserService;