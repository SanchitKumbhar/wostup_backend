const express=require("express")
const {createTeamMember} = require("../controllers/teamMemberController/teamMember.Controller");

router=express.Router();

router.patch("/v1/createTeamMember",createTeamMember);

module.exports=router;
