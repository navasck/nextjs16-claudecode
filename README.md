

## Getting Started


npm install @tanstack/react-query zustand @hookform/resolvers zod react-hook-form lucide-react
npm install --save-dev @tanstack/react-query-devtools




## One Important Advice

Do NOT overuse React Query in Next.js 16.

A lot of fetching can now happen directly on the server.

Use React Query mainly for:

client-side mutations
live updates
infinite scroll
client caching
interactive filtering

This is a huge mindset shift from traditional React apps.


## React Query vs Next.js Cache

This is where many developers get confused.

Next.js Cache
Handles:

server fetch cache
route cache
rendering cache
ISR
HTML cache


React Query Cache
Handles:

client cache
browser cache
interactive data
mutations
infinite scroll


## Most Important APIs to Learn

These are core in Next.js 16:


cache: 'force-cache'
cache: 'no-store'

revalidate

revalidateTag()

dynamic

unstable_cache()



## route handlers

params is now async.