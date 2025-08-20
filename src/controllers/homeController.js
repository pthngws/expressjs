const CRUDService = require('../services/CRUDService');

let getHomePage = async (req, res) => {
  try {
    return res.send('Nguyễn Hữu Trưng');
  } catch (e) {
    console.log(e);
  }
}

let getAboutPage = (req, res) => {
  return res.render('test/about.ejs');
}

let getCRUD = (req, res) => {
  return res.render('crud.ejs');
}

let postCRUD = async (req, res) => {
  let message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send('Post crud to server');
}

let getFindAllCrud = async (req, res) => {
  let data = await CRUDService.getAllUser();
  console.log(data);
  return res.render('users/findAllUser.ejs', {
    datalist: data 
  });
}

let getEditCrud = async (req, res) => {
  let userId = req.query.id; //vi tren view id=1
  if (userId) { //check Id
    let userData = await CRUDService.getUserInfoById(userId);

    console.log(userData);
    return res.render('users/updateUser.ejs', {
      data: userData
    });

  } else {
    return res.send('không lay duoc id');
  }
}

let putCRUD = async (req, res) => {
  let data = req.body;
  let datal = await CRUDService.updateUser(data); 
  return res.render('users/findAllUser.ejs', {
    datalist: datal
  });
}

let deleteCRUD = async (req, res) => {
  let id = req.query.id; 
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!!!!!!!!!!!');
  } else {
    return res.send('Not find user')
  }
}

module.exports = {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllCrud: getFindAllCrud,
  getEditCrud: getEditCrud,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD
}