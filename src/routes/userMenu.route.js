const express = require('express');
const router = express.Router();
const menuController = require("../controllers/userMenu.controller");

router.post("/menu-Create", menuController.menuCreate)
router.post("/menu-List", menuController.pagesList)
router.post("/menus-Lists", menuController.menuList)
router.post("/menu-page-List", menuController.menuPageList)
router.post("/menu-page-Detail", menuController.menuPageDetail)
router.post("/page-Detail", menuController.pageDetail)
router.post("/pages-Update", menuController.pagesUpdate)
router.post("/post-office-detail-fetch-api", menuController.fetchingTheAddressUsingPincode)

router.post("/user/Create", menuController.userCreate)
router.post("/user/List", menuController.userList)
router.post("/user/Detail", menuController.userDetail)
router.post("/user/Profile", menuController.userProfile)
router.post("/user/Update", menuController.userUpdate)

router.post("/menuPermission/Create", menuController.menuPermissionCreate)
router.post("/menuPermission/List", menuController.menuPermissionList)
// router.post("/menuPermission/Detail", menuController.menuPermissionDetail)
router.post("/menuPermission/Update", menuController.menuPermissionUpdate)

router.post("/role/Create", menuController.roleCreate)
router.post("/role/List", menuController.roleList)
router.post("/role/Detail", menuController.roleDetail)
router.post("/role/Update", menuController.roleUpdate)
module.exports=router;