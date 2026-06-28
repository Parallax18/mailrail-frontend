Events should have actions
eg - USER_SIGNUP
 Actions - Welcome mail
 Notify admin

 NEW_ORDER
 Actions - Pending email
 Notify Admin (SSE)
 Push notificaitons


Events/actions/workflows are bi-directional. They can be created in code and would show up on the frontend or created in the UI and exported to code, kinda like StrapiCMS. (Not thought this out completely though, coz it might mean the developer has to create a folder to hold these workflow configurations, flows can get complex too. But I think this would work)
