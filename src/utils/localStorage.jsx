
const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "emp1@ems.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 1,
    },
    tasks: [
      {
        taskTitle: "Prepare sales report",
        taskDescription: "Compile the sales data for Q1 and prepare a report.",
        category: "Reporting",
        taskDate: "2025-08-15",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Team meeting",
        taskDescription: "Attend the weekly sync-up meeting with the team.",
        category: "Meeting",
        taskDate: "2025-08-12",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Update client database",
        taskDescription: "Update the CRM with new client details.",
        category: "Data Entry",
        taskDate: "2025-08-18",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 2,
    firstName: "Ishita",
    email: "emp2@ems.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 1,
      newTask: 1,
    },
    tasks: [
      {
        taskTitle: "Bug fixing",
        taskDescription: "Resolve UI bugs reported in the last sprint.",
        category: "Development",
        taskDate: "2025-08-16",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Write documentation",
        taskDescription: "Prepare technical documentation for the new module.",
        category: "Documentation",
        taskDate: "2025-08-10",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Code review",
        taskDescription: "Review PRs submitted by teammates.",
        category: "Review",
        taskDate: "2025-08-17",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Backend API testing",
        taskDescription: "Test APIs for authentication module.",
        category: "Testing",
        taskDate: "2025-08-11",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "emp3@ems.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 1,
    },
    tasks: [
      {
        taskTitle: "Design landing page",
        taskDescription: "Create a responsive design for the landing page.",
        category: "Design",
        taskDate: "2025-08-20",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Client presentation",
        taskDescription: "Present project progress to the client.",
        category: "Presentation",
        taskDate: "2025-08-14",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Market research",
        taskDescription: "Collect competitor analysis data.",
        category: "Research",
        taskDate: "2025-08-19",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 4,
    firstName: "Neha",
    email: "emp4@ems.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 1,
      newTask: 1,
    },
    tasks: [
      {
        taskTitle: "Database optimization",
        taskDescription: "Improve query performance for user table.",
        category: "Database",
        taskDate: "2025-08-21",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Prepare invoices",
        taskDescription: "Generate invoices for July clients.",
        category: "Finance",
        taskDate: "2025-08-10",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Security audit",
        taskDescription: "Perform security audit on authentication module.",
        category: "Security",
        taskDate: "2025-08-18",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Data backup",
        taskDescription: "Backup all project databases to cloud storage.",
        category: "Maintenance",
        taskDate: "2025-08-09",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 5,
    firstName: "Kabir",
    email: "emp5@ems.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 1,
    },
    tasks: [
      {
        taskTitle: "Customer support",
        taskDescription: "Reply to pending support tickets.",
        category: "Support",
        taskDate: "2025-08-11",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Product demo",
        taskDescription: "Give demo of the new features to potential clients.",
        category: "Demo",
        taskDate: "2025-08-13",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Write blog post",
        taskDescription: "Publish a blog on upcoming product updates.",
        category: "Content",
        taskDate: "2025-08-17",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
];

  const admin = [{
    "id": 1,
    "email": "admin@ems.com",
    "password": "123"
  }]


  export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
  }

  export const getLocalStorage = () => {
    const employees= JSON.parse(localStorage.getItem('employees'))
    const admin= JSON.parse(localStorage.getItem('admin'))

    return {employees, admin}
  }