const { Task, WorkspaceMember } = require("../models/index");

async function createTaskService(workspaceId, titile, description, status, assigneeUserId, projectId, milestoneId, dueDate, userId) {
    const isMember = await WorkspaceMember.findOne({
        workspaceId,
        userId
    });

    if (!isMember) {
        return { statuscode: 403, data: null };
    }

    const data = await Task.create({ workspaceId, titile, description, status, assigneeUserId, projectId, milestoneId, dueDate, createdBy: userId });

    return { statuscode: 201, data: data };
}

async function updateTaskService(taskId, userId, body) {
    if (!userId) {
        return { statuscode: 400, data: null };
    }

    const task = await Task.findById(taskId, { createdBy: 1 });

    if (!task) {
        return { statuscode: 404, data: null };
    }

    if (task.createdBy.toString() !== userId.toString()) {
        return { statuscode: 403, data: null };
    }

    const data = await Task.updateOne(
        { _id: taskId },
        { $set: body }
    );

    return { statuscode: 200, data };
}

async function taskDeleteService(taskId, userId) {
    const task = await Task.findById(taskId, { createdBy: 1 });

    if (!task) {
        return { statuscode: 404, data: null };
    }

    if (task.createdBy.toString() !== userId.toString()) {
        return { statuscode: 403, data: null };
    }

    const data = await Task.deleteOne({ _id: taskId });
    return { statuscode: 200, data: data };
}

async function taskGetByIdService(taskId) {
    const data = await Task.findById({
        _id: taskId
    });

    return { statuscode: 200, data };
}

async function taskGetAllService(projectId) {
    const data = await Task.find({
        projectId: projectId
    });

    return { statuscode: 200, data };
}

module.exports = {
    createTaskService,
    updateTaskService,
    taskDeleteService,
    taskGetByIdService,
    taskGetAllService
}

