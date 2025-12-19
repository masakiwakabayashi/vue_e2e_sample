## Project Setup

```sh
yarn install
```

```sh
yarn run dev
```

## Unit Test

```sh
yarn run test:unit
```


## E2E Test
```sh
yarn playwright test
```


## Supabase

```sh
yarn supabase start
```

```sh
yarn supabase db reset
```

```sh
yarn supabase status
```

## Create Migration

```sh
yarn supabase db diff --use-migra -f {migration_name}
```
