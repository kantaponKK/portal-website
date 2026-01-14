export function capitalizeSnackbar(str: string): string {
    if (typeof (str) === 'string' && str) {
        str = str.toUpperCase()
        str = str.replaceAll(" ", "_")
        str = str.replaceAll(".", "_")

        return str
    } else {
        return str
    }
}

export function capitalizeCheckSnackbar(str: string): string {
    if (typeof (str) === 'string' && str) {
        str = str.toUpperCase()

        return str
    } else {
        return str
    }
}

export function capitalize(str: string): string {
    if (typeof (str) === 'string' && str) {
        str = str.toUpperCase()

        return str
    } else {
        return str
    }
}

export function decapitalize(str: string): string {
    if (typeof (str) === 'string' && str) {
        str = str.toLowerCase()

        return str
    } else {
        return str
    }
}

export function removeSpace(str: string): string {
    if (typeof (str) === 'string' && str) {
        str = str.replaceAll(" ", "")

        return str
    } else {
        return str
    }
}
