const forumData = {
    categories: [
        {
            id: 1,
            name: "Общие обсуждения",
            description: "Общие темы и обсуждения сервера EvelX",
            icon: "fas fa-comments",
            topics: 245,
            posts: 3421,
            lastPost: {
                title: "Добро пожаловать на сервер!",
                author: "AdminEvelX",
                time: "2 минуты назад"
            }
        },
        {
            id: 2,
            name: "Новости и обновления",
            description: "Последние новости и обновления сервера",
            icon: "fas fa-newspaper",
            topics: 89,
            posts: 1567,
            lastPost: {
                title: "Обновление 2.1.5 - Новые возможности",
                author: "ModerEvelX",
                time: "1 час назад"
            }
        },
        {
            id: 3,
            name: "Техническая поддержка",
            description: "Помощь с техническими вопросами и проблемами",
            icon: "fas fa-tools",
            topics: 156,
            posts: 892,
            lastPost: {
                title: "Проблема с подключением к серверу",
                author: "Player123",
                time: "30 минут назад"
            }
        },
        {
            id: 4,
            name: "Гайды и туториалы",
            description: "Полезные гайды и обучающие материалы",
            icon: "fas fa-book",
            topics: 78,
            posts: 445,
            lastPost: {
                title: "Гайд по началу игры для новичков",
                author: "ProGamer",
                time: "3 часа назад"
            }
        },
        {
            id: 5,
            name: "Жалобы и предложения",
            description: "Жалобы на игроков и предложения по улучшению",
            icon: "fas fa-exclamation-triangle",
            topics: 134,
            posts: 678,
            lastPost: {
                title: "Предложение: Добавить новые мини-игры",
                author: "CreativePlayer",
                time: "45 минут назад"
            }
        },
        {
            id: 6,
            name: "Флудилка",
            description: "Свободное общение и развлечения",
            icon: "fas fa-smile",
            topics: 567,
            posts: 8901,
            lastPost: {
                title: "Что слушаете сейчас?",
                author: "MusicLover",
                time: "5 минут назад"
            }
        }
    ],

    recentPosts: [
        {
            id: 1,
            title: "Добро пожаловать на новый форум EvelX!",
            content: "Рады приветствовать всех на обновленном форуме нашего сервера. Здесь вы можете обсуждать игру, делиться опытом и находить новых друзей...",
            author: "AdminEvelX",
            avatar: "A",
            category: "Общие обсуждения",
            time: "2 минуты назад",
            views: 127,
            replies: 15,
            likes: 23
        },
        {
            id: 2,
            title: "Обновление сервера до версии 2.1.5",
            content: "Сегодня мы выпустили крупное обновление сервера. В нем добавлены новые возможности, исправлены ошибки и улучшена производительность...",
            author: "ModerEvelX",
            avatar: "M",
            category: "Новости и обновления",
            time: "1 час назад",
            views: 89,
            replies: 8,
            likes: 12
        },
        {
            id: 3,
            title: "Проблемы с подключением - решение найдено",
            content: "Если у вас возникают проблемы с подключением к серверу, попробуйте следующие шаги для их решения...",
            author: "TechSupport",
            avatar: "T",
            category: "Техническая поддержка",
            time: "2 часа назад",
            views: 45,
            replies: 3,
            likes: 7
        },
        {
            id: 4,
            title: "Гайд для новичков: Первые шаги на сервере",
            content: "Новичок на сервере? Этот гайд поможет вам быстро освоиться и начать получать удовольствие от игры...",
            author: "ProGamer",
            avatar: "P",
            category: "Гайды и туториалы",
            time: "3 часа назад",
            views: 156,
            replies: 22,
            likes: 34
        },
        {
            id: 5,
            title: "Предложение: Добавить систему достижений",
            content: "Было бы здорово добавить систему достижений на сервер. Это мотивировало бы игроков больше играть и исследовать контент...",
            author: "CreativePlayer",
            avatar: "C",
            category: "Жалобы и предложения",
            time: "4 часа назад",
            views: 67,
            replies: 11,
            likes: 18
        }
    ],

    onlineUsers: [
        { name: "AdminEvelX", status: "Администратор", avatar: "A" },
        { name: "ModerEvelX", status: "Модератор", avatar: "M" },
        { name: "ProGamer", status: "В игре", avatar: "P" },
        { name: "NewPlayer", status: "Новичок", avatar: "N" },
        { name: "VeteranUser", status: "Ветеран", avatar: "V" },
        { name: "TechSupport", status: "Поддержка", avatar: "T" },
        { name: "CreativePlayer", status: "В игре", avatar: "C" },
        { name: "MusicLover", status: "Онлайн", avatar: "M" },
        { name: "GameMaster", status: "В игре", avatar: "G" },
        { name: "FriendlyUser", status: "Онлайн", avatar: "F" }
    ]
};


if (typeof module !== 'undefined' && module.exports) {
    module.exports = forumData;
}