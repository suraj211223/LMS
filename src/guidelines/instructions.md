Handover Documentation
->This holds the final instructions to be followed after the handover of the codebase,a proper cleanup of commit history to be done before resuming work to ensure no senstivite data gets public due to a prior mistake occured during commiting changes.

# 1 Cleaning up of Commit History

->use "git-filter-repo" for rewriting and cleaning the git history

Caution: This is a destructive operation which should not be used lightly; it writes new commits, trees, tags, and blobs corresponding to (but filtered from) the original objects in the repository, then deletes the original history and leaves only the new.

# Steps to use git-filter-repo

1) Create a clone of your repository. You may pass --bare or --mirror to git clone

2) Run git filter-repo --analyze. This will create a directory of reports mentioning multiple things: (a) paths that have existed over time in your repo, (b) renames that have occurred in your repo and (c) sizes of objects aggregated by path/directory/extension/blob-id.

3) Removing sensitive data from the repository
If the sensitive data is the entirety of one or more files, and no version of those files from history needs to be kept in your repository, the "--invert-paths" flag together with one or more --path arguments may come in handy.
```bash
git filter-repo --path <path> --invert-paths
```
4) For checking if the file is removed successfully from the git and its history,run
```bash
git log --all -- secrets.txt
```

5) Rewriting commit messages
```bash
git filter-repo --message-callback \
'return message.replace(b"<old message",b"<new message>")'
```

