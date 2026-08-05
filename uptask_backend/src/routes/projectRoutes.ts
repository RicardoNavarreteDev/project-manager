import { Router } from "express";
import { body, param } from "express-validator";
import { ProjectController } from "../controllers/ProjectController";
import { handleInputErrors } from "../middleware/validation";
import { TaskController } from "../controllers/TaskController";
import { hasProjectAccess, projectExists, requireProjectManager } from "../middleware/project";
import { taskBelongsToProject, taskExists } from "../middleware/task";
import { authenticate } from "../middleware/auth";
import { TeamMemberController } from "../controllers/TeamController";
import { NoteController } from "../controllers/NoteController";
import { taskStatus } from "../models/Task";

const router = Router()

//incluimos autenticacion en todos los endpoints
router.use(authenticate)

/** Routes for project */
router.post('/',
    body('projectName')
        .notEmpty().withMessage('El nombre del Proyecto es obligatorio'),
    body('clientName')
        .notEmpty().withMessage('El nombre del Cliente es obligatorio'),
    body('description')
        .notEmpty().withMessage('La descripcion del proyecto es obligatoria'),
    handleInputErrors,       
    ProjectController.createProjects
)

router.get('/', ProjectController.getAllProjects)

router.get('/:id',
    param('id').isMongoId().withMessage('ID no valido'),
    handleInputErrors,
    ProjectController.getProjectById
)

/** MIDDLEWARE */
router.param('projectId', projectExists)

router.put('/:projectId',
    param('projectId').isMongoId().withMessage('ID no valido'),
    body('projectName')
        .notEmpty().withMessage('El nombre del Proyecto es obligatorio'),
    body('clientName')
        .notEmpty().withMessage('El nombre del Cliente es obligatorio'),
    body('description')
        .notEmpty().withMessage('La descripcion del proyecto es obligatoria'),
    handleInputErrors,
    requireProjectManager,
    ProjectController.updateProject
)

router.delete('/:projectId',
    param('projectId').isMongoId().withMessage('ID no valido'),
    handleInputErrors,
    requireProjectManager,
    ProjectController.deleteProject
)

/** Routes for tasks */

router.post('/:projectId/tasks',
    requireProjectManager,
    body('name')
        .notEmpty().withMessage('El nombre de la tarea es obligatorio'),
    body('description')
        .notEmpty().withMessage('La descripcion de la tarea es obligatoria'),
handleInputErrors, 
    TaskController.createTask
)

router.get('/:projectId/tasks',
    hasProjectAccess,
    TaskController.getProjectTasks
)
/** MIDDLEWARE */
router.param('taskId', taskExists)
router.param('taskId', taskBelongsToProject)

router.get('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('ID no valido'),
    handleInputErrors,
    hasProjectAccess,
    TaskController.getTaskById
)

router.put('/:projectId/tasks/:taskId',
    requireProjectManager,
    param('taskId').isMongoId().withMessage('ID no valido'),
    body('name')
         .notEmpty().withMessage('El nombre de la tarea es obligatorio'),
    body('description')
        .notEmpty().withMessage('La descripcion de la tarea es obligatoria'),
    handleInputErrors,
    TaskController.updateTask
)

router.delete('/:projectId/tasks/:taskId',
    requireProjectManager,
    param('taskId').isMongoId().withMessage('ID no valido'),
    handleInputErrors,
    TaskController.deleteTask
)

router.post('/:projectId/tasks/:taskId/status',
    param('taskId')
        .isMongoId().withMessage('ID no valido'),
    body('status')
        .isIn(Object.values(taskStatus)).withMessage('El estado no es válido'),
    handleInputErrors,
    hasProjectAccess,
    TaskController.updateStatus
)

router.post('/:projectId/tasks/:taskId/checklist',
    body('title')
        .notEmpty().withMessage('El titulo del checklist es obligatorio'),
    handleInputErrors,
    hasProjectAccess,
    TaskController.addChecklistItem
)

router.put('/:projectId/tasks/:taskId/checklist/:checklistItemId',
    param('checklistItemId').isMongoId().withMessage('ID no valido'),
    body('title')
        .optional()
        .notEmpty().withMessage('El titulo del checklist es obligatorio'),
    body('completed')
        .optional()
        .isBoolean().withMessage('El estado del checklist no es valido'),
    handleInputErrors,
    hasProjectAccess,
    TaskController.updateChecklistItem
)

router.delete('/:projectId/tasks/:taskId/checklist/:checklistItemId',
    param('checklistItemId').isMongoId().withMessage('ID no valido'),
    handleInputErrors,
    hasProjectAccess,
    TaskController.deleteChecklistItem
)

/** Routes para team */
router.post('/:projectId/team/find',
    body('email')
        .trim()
        .normalizeEmail()
        .isEmail().withMessage('E-mail no válido'),
    handleInputErrors,
    requireProjectManager,
    TeamMemberController.findMemberByEmail
)

router.get('/:projectId/team',
    hasProjectAccess,
    TeamMemberController.getProjectTeam
)

router.post('/:projectId/team',
    body('id')
        .isMongoId().withMessage('Id no válido'),
    handleInputErrors,
    requireProjectManager,
    TeamMemberController.addMemberById
)

router.delete('/:projectId/team/:userId',
    param('userId')
        .isMongoId().withMessage('Id no válido'),
    handleInputErrors,
    requireProjectManager,
    TeamMemberController.removeMemberById
)

/** Routes para Notes */
router.post('/:projectId/tasks/:taskId/notes',
    body('content')
         .notEmpty().withMessage('El contenido de la nota es obligatorio'),
    handleInputErrors,
    hasProjectAccess,
    NoteController.createNote
)

router.get('/:projectId/tasks/:taskId/notes',
    hasProjectAccess,
    NoteController.getTaskNotes
)

router.delete('/:projectId/tasks/:taskId/notes/:noteId',
    param('noteId').isMongoId().withMessage('Id no válido'),
    handleInputErrors,
    hasProjectAccess,
    NoteController.deleteNote
)


export default router
