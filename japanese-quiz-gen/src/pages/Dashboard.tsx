import {
    Plus,
    Library,
    BarChart3,
    FileEdit,
    Upload,
    Star,
    MoreVertical,
    Eye,
    Pencil,
    Calendar,
    Users
} from "lucide-react"
import { Button } from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"
import { Badge } from "../components/ui/Badge"

export function Dashboard() {
    const stats = [
        { label: "Quizzes", value: "42", icon: FileEdit, color: "text-primary-600", bg: "bg-primary-50" },
        { label: "Published", value: "38", icon: Upload, color: "text-success", bg: "bg-green-50" },
        { label: "Drafts", value: "12", icon: Library, color: "text-warning", bg: "bg-yellow-50" },
        { label: "Rating", value: "4.8", icon: Star, color: "text-accent-600", bg: "bg-orange-50" },
    ]

    const recentQuizzes = [
        {
            id: 1,
            title: "レストラン会話 (Restaurant)",
            level: "N4",
            questions: 15,
            date: "Jan 15, 2024",
            students: 28,
        },
        {
            id: 2,
            title: "旅行の準備 (Travel Prep)",
            level: "N3",
            questions: 20,
            date: "Jan 12, 2024",
            students: 15,
        },
        {
            id: 3,
            title: "敬語の練習 (Keigo Practice)",
            level: "N2",
            questions: 25,
            date: "Jan 10, 2024",
            students: 22,
        },
    ]

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-200 p-8">
                <div className="relative z-10 max-w-2xl">
                    <h1 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                        Welcome back, Sensei! 👋
                    </h1>
                    <p className="text-gray-600 text-lg mb-8">
                        Ready to create engaging quizzes for your students today?
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="shadow-lg shadow-primary-600/20">
                            <Plus className="mr-2 h-5 w-5" />
                            Create New Quiz
                        </Button>
                        <Button variant="secondary" size="lg">
                            <Library className="mr-2 h-5 w-5" />
                            View Library
                        </Button>
                        <Button variant="ghost" size="lg">
                            <BarChart3 className="mr-2 h-5 w-5" />
                            Analytics
                        </Button>
                    </div>
                </div>

                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-primary-50/50 blur-3xl opacity-50" />
                <div className="absolute bottom-0 right-20 h-40 w-40 rounded-full bg-secondary-600/10 blur-2xl opacity-50" />
            </section>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="flex items-center p-6">
                            <div className={`mr-4 rounded-xl p-3 ${stat.bg}`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                                <div className="text-2xl font-bold font-heading text-gray-900">{stat.value}</div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </section>

            {/* Recent Quizzes */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-heading font-bold text-gray-900">Recent Quizzes</h2>
                    <Button variant="ghost" className="text-primary-600 hover:text-primary-700">
                        View All
                    </Button>
                </div>
                <div className="grid gap-4">
                    {recentQuizzes.map((quiz) => (
                        <Card key={quiz.id} className="group hover:border-primary-200 transition-all duration-300">
                            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="rounded-lg bg-gray-100 p-3 group-hover:bg-primary-50 transition-colors">
                                        <FileEdit className="h-6 w-6 text-gray-500 group-hover:text-primary-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-semibold text-lg text-gray-900 mb-1 group-hover:text-primary-700 transition-colors">
                                            {quiz.title}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                                            <Badge variant={quiz.level.toLowerCase() as any}>{quiz.level}</Badge>
                                            <span className="flex items-center">
                                                <span className="mr-1.5 h-1 w-1 rounded-full bg-gray-300" />
                                                {quiz.questions} questions
                                            </span>
                                            <span className="flex items-center">
                                                <span className="mr-1.5 h-1 w-1 rounded-full bg-gray-300" />
                                                <Calendar className="mr-1 h-3 w-3" />
                                                {quiz.date}
                                            </span>
                                            <span className="flex items-center">
                                                <span className="mr-1.5 h-1 w-1 rounded-full bg-gray-300" />
                                                <Users className="mr-1 h-3 w-3" />
                                                {quiz.students} students
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                                    <Button variant="ghost" size="sm" className="hidden sm:flex">
                                        <Eye className="mr-2 h-4 w-4" />
                                        View
                                    </Button>
                                    <Button variant="secondary" size="sm">
                                        <Pencil className="mr-2 h-4 w-4" />
                                        Edit
                                    </Button>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    )
}
