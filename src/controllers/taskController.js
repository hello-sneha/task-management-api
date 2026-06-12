const Task = require('../models/Task')

// get all tasks
const getAllTasks = async (req, res) => {
    try {

        const filter = {}

        // filtering
        if(req.query.status) {
            filter.status = req.query.status
        }

        if(req.query.priority) {
            filter.priority = req.query.priority
        }

        // search
        if(req.query.search) {
            filter.$or = [
                { title: { $regex: req.query.search, $options: 'i' } },
                { description: { $regex: req.query.search, $options: 'i' } }
            ]
        }

        // pagination
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip = (page -1) * limit

        // sorting
        const sort = {}
        if(req.query.sort) {
            sort[req.query.sort] = 1
        }


        const tasks = await Task.find(filter).sort(sort).skip(skip).limit(limit)
        const total = await Task.countDocuments(filter)
        res.status(200).json({
            total,
            page,
            limit,
            tasks
        })

    } catch (err) {
        res.status(500).json({ message: err.message})
    }
}

// get task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
        if(!task) {
            return res.status(404).json({ message: 'Task not found!'})
        }
        res.status(200).json(task)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// POST - create task
const createTask = async (req, res) => {
    try {
        if(!req.body.title) {
            return res.status(400).json({ message: 'Title is required' })
        }
        const task = new Task({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            priority: req.body.priority
        })
        await task.save()
        res.status(201).json(task)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// PUT - update task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true}
        )
        if(!task) {
            return res.status(404).json({ message: 'Task not found!'})
        }
        res.status(200).json(task)
    }catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// DELETE - delete task
const deleteTask = async (req, res) => {
    try{
        const task = await Task.findByIdAndDelete(req.params.id)
        if(!task) {
            return res.status(404).json({ message: 'Task npt found!'})
        }
        res.status(200).json({ message: 'Task deleted!'})
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// statistics
const getStats = async( req, res) => {
    try {
        
        const total = await Task.countDocuments()
        const pending = await Task.countDocuments({ status: 'pending' })
        const completed = await Task.countDocuments({ status: 'completed' })
        const highPriority = await Task.countDocuments({ priority: 'high' })

         res.status(200).json({
            total,
            pending,
            completed,
            highPriority
        })
        
    } catch (err) {
        
        res.status(500).json({ message: err.message})
    }
}
module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getStats
}