const async_handler = require("express-async-handler");
const { createTeamMemberService } = require("../../services/teamMemberService");

const createTeamMember = async_handler(async (req, res) => {
    const { workspaceId, email, memberName, role, skills } = req.body;

    if (!workspaceId || !email) {
        return res.status(400).json({ message: "workspaceId and email are required" });
    }

    const { status, member } = await createTeamMemberService(workspaceId, email, memberName, role, skills);
    if (status != 200) {
        return res.status(400).json({ message: "team member not created" });
    }

    res.status(201).json({ message: "team member created", member });
});

module.exports = { createTeamMember };