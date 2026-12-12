import { motion } from "framer-motion";
import { useState } from "react";

import ProjectModal from "./ProjectModal";

import wildfire from "../assets/wildfire.png";
import nxtwatch from "../assets/nxtwatch.png";
import cropreccomendation from "../assets/cropreccomendation.png";
import jobbyapp from "../assets/jobbyapp.png";
import energy from "../assets/energy.png";
import stock from "../assets/stock.png";

import {
  fadeInUp,
  staggerContainer,
} from "../utils/animations";

const projects = [
  {
    title: "SmartBusAI",

    description:
      "In-progress multi-agent reinforcement learning system for reducing bus bunching using Delhi GTFS data.",

    fullDescription:
      "An independent research project addressing bus bunching on a single route with a multi-agent deep reinforcement learning system. Each of approximately five buses is controlled through a MAPPO agent using centralised training and decentralised execution. The system combines coordinated holding, limited stop-skipping, and safe speed advice while training under synthetic GPS noise and dropout. A PettingZoo simulator with synthetic passenger demand, stochastic travel times, and 15–20 GTFS stops feeds a FastAPI and Streamlit decision-support interface with Plotly visualizations and a Folium map. Evaluation compares no control, schedule-based holding, headway-based holding, and Wang and Sun’s 2020 multi-agent method using headway irregularity, passenger waiting time, in-vehicle delay, and skipped-stop share.",

    image: null,

    technologies: [
      "Python",
      "PyTorch",
      "MAPPO",
      "PettingZoo",
      "GTFS",
      "FastAPI",
      "Streamlit",
      "Plotly",
      "Folium",
      "SQLite",
    ],

    status: "In Progress",
  },
  {
    title: "Wildfire Prediction System",

    description:
      "AI-powered wildfire prediction and monitoring system built using STGCN and LSTM deep learning models.",

    fullDescription:
      "AI-powered wildfire prediction and monitoring system built using STGCN and LSTM deep learning models to forecast wildfire risk based on environmental, weather, and geographical conditions. The platform includes an interactive analytics dashboard with real-time visualization, risk assessment insights, prediction reports, and data-driven monitoring tools for efficient wildfire management and early warning support.",

    image: wildfire,

    technologies: [
      "Python",
      "TensorFlow",
      "LSTM",
      "STGCN",
      "Power BI",
    ],

    demo:
      "https://github.com/DurgaPrasadPolisetty/Wildfire_prediction_GNN",

    github:
      "https://github.com/DurgaPrasadPolisetty/Wildfire_prediction_GNN",
  },

  {
    title: "Jobby APP",

    description:
      "Responsive job search platform with JWT authentication and protected routes.",

    fullDescription:
      "Responsive job search platform inspired by modern recruitment portals, featuring secure JWT authentication, protected routes, dynamic job search, salary and employment-type filters, REST API integration, and seamless user experience with React Router and local storage persistence.",

    image: jobbyapp,

    technologies: [
      "React JS",
      "JWT",
      "REST API",
      "CSS",
      "React Router",
    ],

    demo: "https://nakuarijob.ccbp.tech/",

    github:
      "https://github.com/DurgaPrasadPolisetty",
  },

  {
    title: "NxtWatch App",

    description:
      "Responsive video streaming platform inspired by YouTube.",

    fullDescription:
      "Responsive video streaming platform inspired by YouTube, featuring secure authentication, protected routes, dynamic search functionality, video categorization, trending sections, saved videos, and seamless light/dark theme switching with a modern user-friendly interface.",

    image: nxtwatch,

    technologies: [
      "React JS",
      "Authentication",
      "REST API",
      "Routing",
      "Theme Switch",
    ],

    github:
      "https://github.com/DurgaPrasadPolisetty",

    demo: "https://wdp.ccbp.tech/",
  },

  {
    title: "Crop Recommendation System",

    description:
      "AI-powered crop recommendation using BiLSTM and LSTM models.",

    fullDescription:
      "AI-powered Crop Recommendation System using BiLSTM and LSTM models to predict the most suitable crop based on soil nutrients, weather conditions, humidity, and environmental factors, featuring an interactive farmer-friendly dashboard with Explainable AI (XAI) insights.",

    image: cropreccomendation,

    technologies: [
      "Python",
      "BiLSTM",
      "LSTM",
      "Machine Learning",
      "XAI",
    ],

    github:
      "https://github.com/DurgaPrasadPolisetty/Crop-Recommendation-System-ML",

    demo:
      "https://github.com/DurgaPrasadPolisetty/Crop-Recommendation-System-ML",
  },

  {
    title: "Energy Insights",

    description:
      "Full-stack energy analytics platform that processes 2M+ readings and predicts household consumption.",

    fullDescription:
      "Built a full-stack energy analytics platform that converts 2M+ minute-level readings from the UCI Household Power Consumption dataset into 34,000+ hourly records using rolling averages, lag features, and calendar features. Trained and compared Random Forest, Linear Regression, and LSTM models, then deployed the best-performing Random Forest through a FastAPI backend. The React dashboard includes 15+ analytics endpoints, live weather integration, anomaly detection, forecasting, CO2 estimates, and slab-based bill estimation across 15+ Indian states.",

    image: energy,

    technologies: [
      "Python",
      "FastAPI",
      "React JS",
      "Scikit-learn",
      "Recharts",
    ],

    github:
      "https://github.com/DurgaPrasadPolisetty/MiniProject_DS_AIML-B_2026_Energy_Insights",

    demo:
      "https://github.com/DurgaPrasadPolisetty/MiniProject_DS_AIML-B_2026_Energy_Insights",
  },
  {
    title: "Stock Sim",

    description:
      "AI-assisted stock trading platform with secure authentication and portfolio analytics.",

    fullDescription:
      "Built a full-stack stock trading platform using React, Node.js, Express.js, and MySQL, with JWT-based authentication and secure session handling. Implemented portfolio tracking, trade execution, wallet management, and transaction history, along with RESTful APIs for dashboard, analytics, watchlist, and leaderboard modules. Integrated Google Gemini API for AI-driven trading insights and simulated dynamic price updates for real-time market behavior.",
    image: stock,
    technologies:[
      "React",
      "Node JS",
      "Express",
      "Tailwind CSS",
      "My SQL",
      "Rest APIs"
    ],

    github:
      "https://github.com/DurgaPrasadPolisetty/stock-market-app",

  },
];

function Projects() {

  const [selectedProject, setSelectedProject] =
    useState(null);

  return (

    <section
      id="projects"
      className="
        min-h-screen
        bg-[#403B46]
        px-6
        md:px-12
        py-24
        overflow-hidden
      "
    >

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-orange-400 font-medium text-lg mb-3">

            Projects

          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">

            Featured Works

          </h2>

        </motion.div>

        {/* GRID */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
          "
        >

          {projects.map((project, index) => (

            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
              }}
              onClick={() =>
                setSelectedProject(project)
              }
              className="
                bg-[#4B4653]
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-300
                cursor-pointer
                group
              "
            >

              {/* IMAGE */}

              <div className="overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      w-full
                      h-[240px]
                      object-cover
                      group-hover:scale-105
                      transition-transform
                      duration-500
                    "
                  />
                ) : (
                  <div className="
                    w-full
                    h-[240px]
                    bg-gradient-to-br
                    from-slate-800
                    via-slate-700
                    to-orange-400
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-white
                    gap-3
                  ">
                    <span className="text-5xl font-bold">SBAI</span>
                    {project.status && (
                      <span className="bg-white/15 border border-white/30 px-4 py-1 rounded-full text-sm">
                        {project.status}
                      </span>
                    )}
                  </div>
                )}

              </div>

              {/* CONTENT */}

              <div className="p-6 space-y-5">

                <h3
                  className="
                    text-2xl
                    font-semibold
                    text-white
                  "
                >

                  {project.title}

                </h3>

                <p
                  className="
                    text-gray-300
                    leading-7
                  "
                >

                  {project.description}

                </p>

                {/* TECHNOLOGIES */}

                <div className="flex flex-wrap gap-3">

                  {project.technologies.map(
                    (tech, index) => (

                      <span
                        key={index}
                        className="
                          bg-orange-400/20
                          text-orange-300
                          px-3
                          py-1
                          rounded-full
                          text-sm
                        "
                      >

                        {tech}

                      </span>

                    )
                  )}

                </div>

              </div>

            </motion.div>

          ))}

        </motion.div>

      </div>

      {/* MODAL */}

      <ProjectModal
        project={{
          ...selectedProject,
          description:
            selectedProject?.fullDescription,
        }}
        isOpen={selectedProject !== null}
        onClose={() =>
          setSelectedProject(null)
        }
      />

    </section>
  );
}

export default Projects;