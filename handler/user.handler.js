"use strict";

const userService = require("../service/user.service");

class HandlerUser {
  constructor() {
    this.svcuser = new userService();
  }

  Index = (req, res) => {
    try {
      res.status(200).json({
        message: "Success",
        data: this.svcuser.GetAllData(),
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "internal server Error",
      });
    }
  };

  Create = (req, res) => {
    try {
      const dataReq = req.body;
      this.svcuser.AddData(dataReq);
      res.status(201).json({
        message: "Success Add new User",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "internal server Error",
      });
    }
  };

  Show = (req, res) => {
    try {
      const id = parseInt(req.params.id);

      const dataUser = this.svcuser.GetDataById(id);
      if (!dataUser) {
        return res.status(404).json({
          message: "not found user",
        });
      }
      res.status(200).json({
        message: "Success",
        data: dataUser,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "internal server Error",
      });
    }
  };

  Update = (req, res) => {
    try {
      const dataReq = req.body;
      const id = parseInt(req.params.id);
      const msg = this.svcuser.Update(dataReq, id);
      if (msg == "not found") {
        return res.status(404).json({
          message: "not found user",
        });
      }
      res.status(200).json({
        message: "Success Update User",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "internal server Error",
      });
    }
  };

  Delete = (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const msg = this.svcuser.Delete(id);
      if (msg == "not found") {
        return res.status(404).json({
          message: "not found user",
        });
      }
      res.status(200).json({
        message: "Success delete User",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "internal server Error",
      });
    }
  };
}

module.exports = HandlerUser;
