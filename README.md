# Unintentional route invocations bug

Reproduction steps:

Start this application with `npm run dev`

Execute the following request via `curl`:

```sh
$ curl 'localhost:5173/foo
```

You should see the following output in the server terminal:

```
root loader
foo loader
```

Now run the following curl command to send a RR Data request for the `routes/foo` route _only_:

```
$ curl 'localhost:5173/foo.data?_routes=routes%2Ffoo'
```

You will notice that you still see `root loader` being logged. Ths is the bug.

When requesting data for a specific set of routes, only those route loaders should execute.

Instead, all the matched route loaders are invoked, based on the request's `pathname`, and the `_routes` parameter is ignored.