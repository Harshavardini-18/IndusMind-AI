import chromadb
from sentence_transformers import SentenceTransformer
from langchain_text_splitters import RecursiveCharacterTextSplitter

# Create ChromaDB client
client = chromadb.PersistentClient(path="database")

# Create or load collection
collection = client.get_or_create_collection(
    name="industrial_documents"
)

# Load embedding model
model = SentenceTransformer("all-MiniLM-L6-v2")

# Text splitter
splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=100
)


def add_document(text, filename):
    """
    Split the document into chunks,
    generate embeddings,
    and store them in ChromaDB.
    """

    chunks = splitter.split_text(text)

    ids = []
    embeddings = []
    documents = []

    for i, chunk in enumerate(chunks):
        ids.append(f"{filename}_{i}")
        documents.append(chunk)
        embeddings.append(model.encode(chunk).tolist())

    collection.add(
        ids=ids,
        documents=documents,
        embeddings=embeddings
    )


def search_document(question):

    embedding = model.encode(question).tolist()

    results = collection.query(
        query_embeddings=[embedding],
        n_results=3
    )

    if len(results["documents"]) == 0:
        return []

    return results["documents"][0]