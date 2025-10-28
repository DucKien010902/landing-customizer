'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI, api } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

export default function Login() {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const router = useRouter();

    // Check if already authenticated and load remembered credentials
    useEffect(() => {
        if (isAuthenticated()) {
            router.push('/home');
            return;
        }

        // Load remembered credentials
        const rememberedPhoneNumber = localStorage.getItem('rememberedPhoneNumber');
        const rememberedPassword = localStorage.getItem('rememberedPassword');
        const wasRemembered = localStorage.getItem('rememberMe') === 'true';

        if (wasRemembered && rememberedPhoneNumber && rememberedPassword) {
            setPhoneNumber(rememberedPhoneNumber);
            setPassword(rememberedPassword);
            setRememberMe(true);
        }
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Client-side validation
        if (!phoneNumber || !phoneNumber.trim()) {
            setError('Vui lòng nhập số điện thoại.');
            setIsLoading(false);
            return;
        }

        if (!password || !password.trim()) {
            setError('Vui lòng nhập mật khẩu.');
            setIsLoading(false);
            return;
        }

        // Phone format validation
        const phoneRegex = /^[0-9]{10,11}$/;
        if (!phoneRegex.test(phoneNumber.replace(/[^0-9]/g, ''))) {
            setError('Số điện thoại không đúng định dạng. Vui lòng nhập 10-11 số.');
            setIsLoading(false);
            return;
        }

        // Password length validation
        if (password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự.');
            setIsLoading(false);
            return;
        }

        try {
            // Call login API
            const response = await authAPI.login({ phoneNumber, password });
            if (response.success == true && response.data) {
                const { token, user } = (response.data as any).data;

                // Set token in API client for future requests
                api.setToken(token);

                // Store login state and user info
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('authToken', token);
                localStorage.setItem('user', JSON.stringify(user));

                // Handle remember me functionality
                if (rememberMe) {
                    localStorage.setItem('rememberedPhoneNumber', phoneNumber);
                    localStorage.setItem('rememberedPassword', password);
                    localStorage.setItem('rememberMe', 'true');
                } else {
                    // Clear remembered credentials if not checked
                    localStorage.removeItem('rememberedPhoneNumber');
                    localStorage.removeItem('rememberedPassword');
                    localStorage.removeItem('rememberMe');
                }

                // Navigate to home
                router.push('/home');
            } else {
                // Login failed - show specific error messages
                let errorMessage = 'Đăng nhập thất bại. Vui lòng thử lại.';

                if (response.error) {
                    const error = response.error.toLowerCase();

                    // Check for specific error types
                    if (error.includes('password') || error.includes('mật khẩu') || error.includes('incorrect') || error.includes('wrong')) {
                        errorMessage = 'Mật khẩu không chính xác. Vui lòng kiểm tra lại.';
                    } else if (error.includes('phone') || error.includes('user') || error.includes('account') || error.includes('not found') || error.includes('không tồn tại')) {
                        errorMessage = 'Tài khoản không tồn tại. Vui lòng kiểm tra lại số điện thoại.';
                    } else if (error.includes('invalid') || error.includes('format') || error.includes('định dạng')) {
                        errorMessage = 'Số điện thoại không đúng định dạng. Vui lòng nhập số điện thoại hợp lệ.';
                    } else if (error.includes('blocked') || error.includes('disabled') || error.includes('bị khóa')) {
                        errorMessage = 'Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.';
                    } else if (error.includes('expired') || error.includes('hết hạn')) {
                        errorMessage = 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
                    } else {
                        // Use original error message if available
                        errorMessage = response.error;
                    }
                }

                setError(errorMessage);
            }
        } catch (error) {
            console.error('Login error:', error);

            // Handle different types of errors
            let errorMessage = 'Có lỗi xảy ra khi đăng nhập. Vui lòng thử lại.';

            if (error instanceof Error) {
                const errorStr = error.message.toLowerCase();

                if (errorStr.includes('network') || errorStr.includes('fetch')) {
                    errorMessage = 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng.';
                } else if (errorStr.includes('timeout')) {
                    errorMessage = 'Kết nối quá chậm. Vui lòng thử lại.';
                } else if (errorStr.includes('400')) {
                    errorMessage = 'Thông tin đăng nhập không hợp lệ. Vui lòng kiểm tra lại.';
                } else if (errorStr.includes('401')) {
                    errorMessage = 'Số điện thoại hoặc mật khẩu không chính xác.';
                } else if (errorStr.includes('403')) {
                    errorMessage = 'Tài khoản không có quyền truy cập.';
                } else if (errorStr.includes('404')) {
                    errorMessage = 'Không tìm thấy dịch vụ đăng nhập. Vui lòng liên hệ quản trị viên.';
                } else if (errorStr.includes('500')) {
                    errorMessage = 'Lỗi máy chủ. Vui lòng thử lại sau.';
                }
            }

            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#02272e] via-white to-[#ffd796] dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-md w-full space-y-8 p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-4 border-[#ffd796]">
                <div className="text-center">
                    <h1 className="mx-auto text-center text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        NSL
                    </h1>

                    <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                        Đăng nhập
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Truy cập vào bộ sưu tập template dự án
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-md">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <p className="text-sm font-medium">{error}</p>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Số điện thoại
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#02272e] focus:border-[#02272e] dark:bg-gray-700 dark:text-white"
                                placeholder="Nhập số điện thoại của bạn"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Mật khẩu
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#02272e] focus:border-[#02272e] dark:bg-gray-700 dark:text-white pr-10"
                                    placeholder="Nhập mật khẩu"
                                />
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                                    className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-400 dark:text-gray-300 hover:text-[#02272e]"
                                    onClick={() => setShowPassword((v) => !v)}
                                >
                                    {showPassword ? (
                                        // Eye open icon
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0c0 3.866-4.03 7-9 7s-9-3.134-9-7 4.03-7 9-7 9 3.134 9 7z" />
                                        </svg>
                                    ) : (
                                        // Eye off (closed) icon
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.97 0-9-3.134-9-7 0-1.528.573-2.957 1.575-4.175M6.634 6.634A8.963 8.963 0 0112 5c4.97 0 9 3.134 9 7 0 1.61-.617 3.112-1.688 4.342M15 12a3 3 0 11-6 0 3 3 0 016 0zm-9.9 9.9l15.8-15.8" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="h-4 w-4 text-[#ffd796] focus:ring-[#ffd796] border-gray-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                                Ghi nhớ tài khoản và mật khẩu
                            </label>
                        </div>

                        <div className="text-sm">
                            <a href="#" className="font-medium text-[#02272e] hover:text-[#02272e]/80 dark:text-[#02272e]">
                                Quên mật khẩu?
                            </a>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full flex justify-center py-2 px-4 border-2 border-[#02272e] text-sm font-medium rounded-md text-[#02272e] bg-[#ffd796] hover:bg-[#ffd796]/80 hover:text-white hover:bg-[#02272e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ffd796] disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all duration-200"
                        >
                            {isLoading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#02272e]"></div>
                            ) : (
                                'Đăng nhập'
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Chưa có tài khoản?{' '}
                            <a href="#" className="font-medium text-[#ffd796] hover:text-[#ffd796]/80 dark:text-[#ffd796]">
                                Đăng ký ngay
                            </a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
