import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";

const demoProjects = [
  {
    name: "E-commerce Website Redesign",
    client: "Acme Corporation",
    description: "Complete redesign of the e-commerce platform with modern UI",
    status: "active",
    budget: 8500,
    daysFromNow: 30,
  },
  {
    name: "Mobile Banking App",
    client: "FinTech Solutions",
    description: "Native iOS and Android app for mobile banking",
    status: "active",
    budget: 15000,
    daysFromNow: 60,
  },
  {
    name: "Marketing Landing Page",
    client: "StartupXYZ",
    description: "High-converting landing page for product launch",
    status: "completed",
    budget: 2500,
    daysFromNow: -10,
  },
  {
    name: "CRM Dashboard",
    client: "SalesForce Pro",
    description: "Custom CRM dashboard with analytics and reporting",
    status: "planned",
    budget: 12000,
    daysFromNow: 90,
  },
  {
    name: "Restaurant Booking System",
    client: "Foodie Inc",
    description: "Online reservation system with calendar integration",
    status: "completed",
    budget: 4500,
    daysFromNow: -25,
  },
  {
    name: "AI Chatbot Integration",
    client: "TechCorp",
    description: "OpenAI-powered customer support chatbot",
    status: "active",
    budget: 6500,
    daysFromNow: 45,
  },
];

export async function POST() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const projectsToCreate = demoProjects.map((p) => ({
      userId: session.user.id,
      name: p.name,
      client: p.client,
      description: p.description,
      status: p.status,
      budget: p.budget,
      dueDate: new Date(Date.now() + p.daysFromNow * 24 * 60 * 60 * 1000),
    }));

    const created = await Project.insertMany(projectsToCreate);

    return NextResponse.json({
      message: "Demo projects created",
      count: created.length,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed demo data" },
      { status: 500 }
    );
  }
}