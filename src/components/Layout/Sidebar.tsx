import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  HeartHandshake,
  AlertTriangle,
  FileCheck,
  FileSpreadsheet,
  FileText,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { classNames } from '@/utils/format';

const menuItems = [
  { path: '/dashboard', label: '核心看板', icon: LayoutDashboard },
  { path: '/sales', label: '销售分析', icon: BarChart3 },
  { path: '/welfare', label: '公益金管理', icon: HeartHandshake },
  { path: '/warnings', label: '预警中心', icon: AlertTriangle },
  { path: '/approvals', label: '审批管理', icon: FileCheck },
  { path: '/budget', label: '预算与计划', icon: FileSpreadsheet },
  { path: '/reports', label: '运营报告', icon: FileText },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className={classNames(
        'bg-gradient-to-b from-primary-800 to-primary-900 text-white flex flex-col transition-all duration-300 h-screen sticky top-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="h-16 flex items-center justify-center border-b border-primary-700/50">
        {collapsed ? (
          <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center text-primary-900 font-bold">
            福
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center text-primary-900 font-bold text-lg">
              福彩
            </div>
            <div>
              <div className="font-title font-bold text-gold-400">福利彩票</div>
              <div className="text-xs text-primary-300">公益金分析平台</div>
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    classNames(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                      isActive
                        ? 'bg-primary-600/50 text-white border-l-2 border-gold-500'
                        : 'text-primary-200 hover:bg-primary-700/50 hover:text-white'
                    )
                  }
                >
                  <Icon size={20} className="shrink-0" />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-primary-700/50 p-2">
        <div
          className={classNames(
            'flex items-center gap-3 p-2 rounded-lg mb-2',
            collapsed && 'justify-center'
          )}
        >
          <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 font-medium text-sm shrink-0">
            {user?.name?.charAt(0) || 'U'}
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <div className="text-sm font-medium truncate">{user?.name}</div>
              <div className="text-xs text-primary-400 truncate">
                {user?.role === 'national'
                  ? '国家级管理员'
                  : user?.role === 'provincial'
                    ? '省级管理员'
                    : user?.role === 'municipal'
                      ? '市级管理员'
                      : '项目负责人'}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center p-2 rounded-lg text-primary-300 hover:bg-primary-700/50 hover:text-white transition-colors mb-2"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

        <button
          onClick={handleLogout}
          className={classNames(
            'w-full flex items-center gap-3 p-2 rounded-lg text-primary-200 hover:bg-primary-700/50 hover:text-white transition-colors',
            collapsed && 'justify-center'
          )}
        >
          <LogOut size={18} />
          {!collapsed && <span className="text-sm">退出登录</span>}
        </button>
      </div>
    </aside>
  );
}
