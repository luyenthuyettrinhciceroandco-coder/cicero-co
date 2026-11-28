import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import Home from "./pages/Home";
import Practice from "./pages/Practice";
import Evaluation from "./pages/Evaluation";
import Knowledge from "./pages/Knowledge";
import Assistant from "./pages/Assistant";
import Character from "./pages/Character";
import Profile from "./pages/Profile";
import Friends from "./pages/Friends";
import Competition from "./pages/Competition";
import Leaderboard from "./pages/Leaderboard";
import Rewards from "./pages/Rewards";
import Feedback from "./pages/Feedback";
import Auth from "./pages/Auth";

export default function App() {
  return <AppShell><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/practice" element={<Practice />} />
    <Route path="/evaluation" element={<Evaluation />} />
    <Route path="/knowledge" element={<Knowledge />} />
    <Route path="/assistant" element={<Assistant />} />
    <Route path="/character" element={<Character />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/friends" element={<Friends />} />
    <Route path="/competition" element={<Competition />} />
    <Route path="/leaderboard" element={<Leaderboard />} />
    <Route path="/rewards" element={<Rewards />} />
    <Route path="/feedback" element={<Feedback />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></AppShell>;
}