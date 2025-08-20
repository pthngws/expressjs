const userService = require("../services/userService");

exports.createUser = async (req, res) => {
    try {
        await userService.createUser(req.body);
        res.redirect("/users");
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getUsers = async (req, res) => {
    const users = await userService.getAllUsers();
    res.render("users/findAllUser", { users });
};

exports.getUpdateForm = async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    res.render("users/updateUser", { user });
};

exports.updateUser = async (req, res) => {
    await userService.updateUser(req.params.id, req.body);
    res.redirect("/users");
};

exports.deleteUser = async (req, res) => {
    await userService.deleteUser(req.params.id);
    res.redirect("/users");
};
