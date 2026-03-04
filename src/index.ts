import { prisma } from "./core/db/db";

async function main() {
  // Create Company
  const company = await prisma.company.create({
    data: {
      name: "Company X"
    }
  });

  console.log("Company created:", company);

  // Create Department
  const department = await prisma.department.create({
    data: {
      name: "Sales Department",
      companyId: company.id
    }
  });

  console.log("Department created:", department);

  // Create User
  const user = await prisma.user.create({
    data: {
      email: "admin@company.com",
      name: "Admin User"
    }
  });

  console.log("User created:", user);

  // Create Membership
  const membership = await prisma.membership.create({
    data: {
      userId: user.id,
      departmentId: department.id,
      role: "DEPARTMENT_ADMIN"
    }
  });

  console.log("Membership created:", membership);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });