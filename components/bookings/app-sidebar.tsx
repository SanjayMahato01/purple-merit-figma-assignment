"use client";

import * as React from "react";
import {
  Home,
  BarChart3,
  Zap,
  Wallet,
  BookOpen,
  ChevronRight,
  ChevronsUpDown,
  Calendar1,
  MessageCircleMore,
  Handshake,
  Images,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface AppSidebarProps {
  onOpenAvailability: () => void;
  onBackToOverview: () => void;
}

export function AppSidebar({
  onOpenAvailability,
  onBackToOverview,
}: AppSidebarProps) {
  return (
    <Sidebar collapsible="offcanvas" className="border-r bg-[#F5F6F9]">
      {/* Brand Header */}
      <SidebarHeader className="px-4 py-3">
        <div className="flex items-center gap-2 font-semibold text-black">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-white text-xs font-bold">
            C
          </div>
          <span className="text-[18px] tracking-tight text-black">
            Creators.app
          </span>
        </div>

        {/* Website Switcher */}
        <div className="mt-3">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Your Website
          </p>
          <button className="flex w-full items-center justify-between rounded-md bg-white px-3 py-2 text-[14px] shadow-sm border border-slate-200/80 hover:bg-slate-50 transition">
            <div className="flex items-center gap-2.5">
              <Avatar className="h-8 w-8 bg-slate-900 text-[10px] text-white">
                <AvatarFallback className="bg-slate-900 text-white">
                  AA
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-slate-800 text-md truncate">
                creators.app/aanya
              </span>
            </div>
            <ChevronRight className="h-6 w-6 text-slate-400 ml-2" />
          </button>
        </div>
      </SidebarHeader>

      {/* Navigation Content */}
      <SidebarContent className="px-3">
        {/* OVERVIEW */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[12px] font-semibold uppercase tracking-wider text-slate-400 px-2">
            Overview
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-2">
            {/* Home */}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Bookings - always active */}
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={true}
                onClick={onBackToOverview}
                className="font-medium text-black border border-slate-200/70 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <Calendar1 className="h-4 w-4" />
                  <span>Bookings</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Messages */}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <MessageCircleMore className="h-4 w-4" />
                  <span>Messages</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Analytics */}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4" />
                  <span>Analytics</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* MAIN */}
        <SidebarGroup className="mt-3">
          <SidebarGroupLabel className="text-[12px] font-semibold uppercase tracking-wider text-slate-400 px-2">
            Main
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-1">
            {/* Brands & Work */}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal justify-between">
                <div className="flex items-center gap-2.5">
                  <Handshake className="h-4 w-4" />
                  <span>Brands & Work</span>
                </div>
                <Badge className="h-4 w-4 p-0 flex items-center justify-center rounded-full bg-red-500 text-[10px] text-white hover:bg-red-500">
                  3
                </Badge>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* DM Automation */}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <Zap className="h-4 w-4" />
                  <span>DM Automation</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Scheduling Posts */}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <Images className="h-4 w-4" />
                  <span>Scheduling Posts</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* MORE */}
        <SidebarGroup className="mt-3">
          <SidebarGroupLabel className="text-[12px] font-semibold uppercase tracking-wider text-slate-400 px-2">
            More
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-1">
            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <Wallet className="h-4 w-4" />
                  <span>Wallet & Earnings</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton className="text-black hover:bg-slate-200/50 font-normal">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4" />
                  <span>Learn & Earn</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* User Footer */}
      <SidebarFooter className="p-3">
        <button className="flex w-full items-center justify-between rounded-xl bg-white p-2.5 shadow-sm border border-slate-200/80 hover:bg-slate-50 transition">
          <div className="flex items-center gap-2.5">
            <Avatar className="h-8 w-8 bg-slate-900 text-xs text-white">
              <AvatarFallback className="bg-slate-900 text-white">
                KD
              </AvatarFallback>
            </Avatar>
            <div className="text-left">
              <p className="text-xs font-semibold text-black leading-tight">
                Karina Dang
              </p>
              <p className="text-[11px] text-slate-400 leading-tight truncate max-w-[120px]">
                karina.dang@gmail.com
              </p>
            </div>
          </div>
          <ChevronsUpDown className="h-4 w-4 text-slate-400" />
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}