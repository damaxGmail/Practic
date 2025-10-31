Области хранения данных:
-база данных на json -server
-bff
-редакс стор

Сущности приложения :

-   пользователь БД (список пользователей) , bff (сессия текущего) , стор (отображение в браузере)
-   роль пользователя : БД (список ролей) , BFF (сессия пользователя с ролью), стор (использование на клиенте)
-   статья : БД (список статей), стор (отображение в браузере)
-   комментарий : БД (список комментариев), стор (отображение в браузере)

Таблицы БД :

-   пользователи - users : id / login / password / registred_at / role_id
-   роли - roles : id / name
-   статьи - posts : id / title / image_url / content / published_at
-   комментарий - comments: id / authors_id / post_id / content

Схема состояния BFF:

-сессия текущего пользователя : login / password /role

Схема для редакс стора (на клиенте)

-users : id / login / roleID

-   posts: массив post : id / title / imageURL / publishedAt / commentCounts
-   post : id / title / imageURL / publishedAt / comments: массив comment: id / author / content / publishedAt
-   users: массив user: id / login / registredAt / role
