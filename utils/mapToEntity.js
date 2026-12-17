const mapToEntity = (document) => {
    if (!document) {
        return null;
    }

    const { _id, ...data } = document;

    return {
        id: _id.toString(),
        ...data,
    };
};

module.exports = mapToEntity;