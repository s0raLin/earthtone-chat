
import React from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="h-full flex flex-col px-8 pb-12 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mt-12 mb-14 flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          <div className="absolute -inset-6 bg-sage-200/50 blur-3xl rounded-full"></div>
          <div className="relative w-28 h-28 bg-sage-100 rounded-[32px] flex items-center justify-center border border-sage-200">
            <span className="material-symbols-outlined text-sage-600 text-5xl font-light">chat_bubble</span>
          </div>
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-earth-text-dark">欢迎回来</h1>
          <p className="text-sage-600/70 font-medium">与你的社区实时沟通</p>
        </div>
      </div>

      <div className="flex-grow flex flex-col justify-start space-y-8">
        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-sage-400 group-focus-within:text-sage-600 transition-colors duration-200 text-xl">person</span>
            </div>
            <input 
              defaultValue="Alex Rivers"
              autoComplete="username" 
              className="block w-full pl-14 pr-5 py-5 bg-cream-200/60 border-2 border-transparent focus:border-sage-300 focus:ring-0 rounded-m3 transition-all duration-300 placeholder-sage-400/80 text-earth-dark" 
              placeholder="用户名" 
              type="text"
            />
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-sage-400 group-focus-within:text-sage-600 transition-colors duration-200 text-xl">lock</span>
            </div>
            <input 
              defaultValue="password123"
              autoComplete="current-password" 
              className="block w-full pl-14 pr-14 py-5 bg-cream-200/60 border-2 border-transparent focus:border-sage-300 focus:ring-0 rounded-m3 transition-all duration-300 placeholder-sage-400/80 text-earth-dark" 
              placeholder="密码" 
              type="password"
            />
            <div className="absolute inset-y-0 right-0 pr-5 flex items-center">
              <button className="text-sage-400 hover:text-sage-600 transition-colors" type="button">
                <span className="material-symbols-outlined text-xl">visibility</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button 
            onClick={onLogin}
            className="w-full bg-sage-400 hover:bg-sage-500 text-cream-50 font-bold py-5 rounded-m3 shadow-lg shadow-sage-200 transition-all active:scale-[0.97] flex items-center justify-center space-x-3"
          >
            <span className="text-lg">登录</span>
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </div>

        <div className="flex flex-col items-center space-y-4">
          <button className="text-terracotta-500 font-semibold text-sm hover:text-terracotta-600 transition-colors">忘记密码？</button>
        </div>
      </div>

      <div className="mt-auto pt-8 border-t border-cream-300">
        <div className="text-center">
          <p className="text-sage-600/60 text-sm">
            还没有账号？ 
            <button className="text-sage-600 font-bold ml-1 hover:underline underline-offset-4">立即注册</button>
          </p>
        </div>
      </div>
    </div>
  );
};
