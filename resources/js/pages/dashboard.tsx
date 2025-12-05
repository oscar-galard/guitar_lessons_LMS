import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

interface Course {
    id: number;
    name: string;
    description: string;
    image: string;
}

interface DashboardProps {
    courses: Course[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ courses }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {courses.map((course) => (
                        <Link href={`/courses/${course.id}/content`} key={course.id}>
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border transition-transform duration-300 ease-in-out hover:scale-105">
                                <img
                                    src={course.image}
                                    alt={course.name}
                                    className="absolute inset-0 size-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4 transition-colors duration-300 ease-in-out hover:bg-black/30">
                                    <h3 className="text-white text-lg font-semibold" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>{course.name}</h3>
                                    <p className="text-white text-sm mt-1 line-clamp-2" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>{course.description}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                                Obten tu subscripcion!
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mt-2">
                                Obten acceso a todos los cursos y contenido exclusivo.
                            </p>
                            <Link
                                href={'/pago'}
                                className="mt-4 inline-block bg-blue-500 text-white px-6 py-2 rounded-lg"
                            >
                                Subscribete ahora
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
